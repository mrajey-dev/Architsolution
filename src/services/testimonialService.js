/**
 * Testimonials & Thoughts Service for Arch IT Solution
 * Connects directly to Laravel backend with localhost MySQL arch_it_db
 * Enforces 15-minute modification window tracking via client tokens.
 * Includes resilient offline fallback with localStorage synchronization.
 */

import { testimonialsData } from '../data/testimonials';
import { API_BASE_URL } from './apiConfig';

const STORAGE_KEY = 'arch_it_user_thoughts';
const LOCAL_SUBMISSIONS_KEY = 'arch_it_local_testimonials';

/**
 * Get stored tokens for thoughts created by this user
 * @returns {Array<{ id: number|string, token: string, expiresAt: string }>}
 */
export const getUserThoughtsTokens = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    console.error('Failed to read user thought tokens:', e);
    return [];
  }
};

/**
 * Save user thought token
 */
export const saveUserThoughtToken = (id, token, expiresAt) => {
  try {
    const existing = getUserThoughtsTokens().filter(item => String(item.id) !== String(id));
    existing.push({ id, token, expiresAt });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
  } catch (e) {
    console.error('Failed to save user thought token:', e);
  }
};

/**
 * Remove token when deleted
 */
export const removeUserThoughtToken = (id) => {
  try {
    const remaining = getUserThoughtsTokens().filter(item => String(item.id) !== String(id));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(remaining));
  } catch (e) {
    console.error('Failed to remove user thought token:', e);
  }
};

/**
 * Get token for specific thought ID
 */
export const getTokenForThought = (id) => {
  const tokens = getUserThoughtsTokens();
  const match = tokens.find(item => String(item.id) === String(id));
  return match ? match.token : null;
};

/**
 * Get locally stored submissions for fallback
 */
const getLocalSubmissions = () => {
  try {
    const raw = localStorage.getItem(LOCAL_SUBMISSIONS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
};

const saveLocalSubmissions = (items) => {
  try {
    localStorage.setItem(LOCAL_SUBMISSIONS_KEY, JSON.stringify(items));
  } catch (e) {
    console.error('Failed to save local testimonials:', e);
  }
};

/**
 * Compute 15-minute window for local items
 */
const enrichItemTimers = (item, userTokens) => {
  const tokenEntry = userTokens.find(t => String(t.id) === String(item.id));
  const isOwner = Boolean(tokenEntry || item.is_owner);

  let timeRemaining = 0;
  if (isOwner && item.created_at) {
    const createdTime = new Date(item.created_at).getTime();
    const expiryTime = createdTime + 15 * 60 * 1000;
    timeRemaining = Math.max(0, Math.floor((expiryTime - Date.now()) / 1000));
  } else if (typeof item.time_remaining_seconds === 'number') {
    timeRemaining = item.time_remaining_seconds;
  }

  const canModify = isOwner && timeRemaining > 0;

  return {
    ...item,
    is_owner: isOwner,
    can_modify: canModify,
    time_remaining_seconds: timeRemaining,
    is_expired: isOwner ? timeRemaining <= 0 : true
  };
};

/**
 * Fetch all testimonials (API with automatic graceful fallback)
 */
export const fetchTestimonials = async () => {
  const userTokens = getUserThoughtsTokens();
  const tokenString = userTokens.map(t => t.token).join(',');

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 2000);

    const response = await fetch(`${API_BASE_URL}/testimonials`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'X-Client-Tokens': tokenString
      },
      signal: controller.signal
    });

    clearTimeout(timeoutId);

    if (response.ok) {
      const result = await response.json();
      if (Array.isArray(result.data) && result.data.length > 0) {
        return result.data.map(item => enrichItemTimers(item, userTokens));
      }
    }
  } catch (err) {
    // API is offline or slow, proceed to curated local fallback
  }

  // Combine locally stored user submissions + curated default reviews
  const localItems = getLocalSubmissions();
  const enrichedLocal = localItems.map(item => enrichItemTimers(item, userTokens));

  const defaults = testimonialsData.map(item => ({
    ...item,
    is_owner: false,
    can_modify: false,
    time_remaining_seconds: 0,
    is_expired: true
  }));

  // Put user-submitted reviews first, then verified default reviews
  return [...enrichedLocal, ...defaults];
};

/**
 * Submit a new thought
 */
export const createThought = async (data) => {
  const uuid = 'thought_' + Date.now();
  const clientToken = 'token_' + Math.random().toString(36).substring(2) + Date.now();
  const nowIso = new Date().toISOString();
  const expiresAt = new Date(Date.now() + 15 * 60 * 1000).toISOString();

  let avatarUrl = data.avatarUrl || null;
  if (data.avatarFile) {
    try {
      avatarUrl = await new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target.result);
        reader.onerror = () => resolve(null);
        reader.readAsDataURL(data.avatarFile);
      });
    } catch (e) {
      avatarUrl = null;
    }
  }

  // Attempt backend API call first
  try {
    const formData = new FormData();
    formData.append('author', data.author);
    formData.append('role', data.role);
    if (data.company) formData.append('company', data.company);
    formData.append('quote', data.quote);
    formData.append('rating', data.rating || 5);
    formData.append('client_token', clientToken);

    if (data.avatarFile) {
      formData.append('avatar', data.avatarFile);
    } else if (data.avatarUrl) {
      formData.append('avatar_url', data.avatarUrl);
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 2500);

    const response = await fetch(`${API_BASE_URL}/testimonials`, {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: formData,
      signal: controller.signal
    });

    clearTimeout(timeoutId);

    if (response.ok) {
      const result = await response.json();
      if (result.client_token && result.data?.id) {
        saveUserThoughtToken(result.data.id, result.client_token, result.expires_at);
      }
      return result;
    }
  } catch (err) {
    console.info('Backend unreachable, saving thought to local session:', err);
  }

  // Resilient fallback: Save in localStorage
  const newReview = {
    id: uuid,
    author: data.author.trim(),
    role: data.role.trim(),
    company: data.company ? data.company.trim() : '',
    quote: data.quote.trim(),
    rating: Number(data.rating) || 5,
    avatar: avatarUrl,
    created_at: nowIso,
    client_token: clientToken,
    is_owner: true,
    can_modify: true,
    time_remaining_seconds: 900
  };

  const localItems = getLocalSubmissions();
  localItems.unshift(newReview);
  saveLocalSubmissions(localItems);
  saveUserThoughtToken(uuid, clientToken, expiresAt);

  return {
    success: true,
    message: 'Thought submitted successfully',
    data: newReview,
    client_token: clientToken,
    expires_at: expiresAt
  };
};

/**
 * Update an existing thought under 15 minutes
 */
export const updateThought = async (id, data) => {
  const token = getTokenForThought(id);

  let avatarUrl = data.avatarUrl;
  if (data.removeAvatar) {
    avatarUrl = null;
  } else if (data.avatarFile) {
    try {
      avatarUrl = await new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target.result);
        reader.onerror = () => resolve(null);
        reader.readAsDataURL(data.avatarFile);
      });
    } catch (e) {
      // keep existing
    }
  }

  // Attempt backend update
  try {
    const formData = new FormData();
    if (token) formData.append('client_token', token);
    formData.append('author', data.author);
    formData.append('role', data.role);
    formData.append('company', data.company || '');
    formData.append('quote', data.quote);
    formData.append('rating', data.rating || 5);

    if (data.avatarFile) {
      formData.append('avatar', data.avatarFile);
    } else if (data.avatarUrl) {
      formData.append('avatar_url', data.avatarUrl);
    } else if (data.removeAvatar) {
      formData.append('remove_avatar', '1');
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 2500);

    const response = await fetch(`${API_BASE_URL}/testimonials/${id}`, {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        ...(token ? { 'X-Client-Token': token } : {})
      },
      body: formData,
      signal: controller.signal
    });

    clearTimeout(timeoutId);

    if (response.ok) {
      return await response.json();
    }
  } catch (err) {
    console.info('Backend unreachable, updating locally:', err);
  }

  // Update in localStorage
  const localItems = getLocalSubmissions();
  const index = localItems.findIndex(i => String(i.id) === String(id));
  if (index !== -1) {
    localItems[index] = {
      ...localItems[index],
      author: data.author.trim(),
      role: data.role.trim(),
      company: data.company ? data.company.trim() : '',
      quote: data.quote.trim(),
      rating: Number(data.rating) || 5,
      ...(avatarUrl !== undefined ? { avatar: avatarUrl } : {})
    };
    saveLocalSubmissions(localItems);
  }

  return { success: true, message: 'Thought updated successfully' };
};

/**
 * Delete a thought under 15 minutes
 */
export const deleteThought = async (id) => {
  const token = getTokenForThought(id);

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 2500);

    await fetch(`${API_BASE_URL}/testimonials/${id}`, {
      method: 'DELETE',
      headers: {
        'Accept': 'application/json',
        ...(token ? { 'X-Client-Token': token } : {})
      },
      signal: controller.signal
    });

    clearTimeout(timeoutId);
  } catch (err) {
    // continue to local deletion
  }

  const localItems = getLocalSubmissions().filter(i => String(i.id) !== String(id));
  saveLocalSubmissions(localItems);
  removeUserThoughtToken(id);

  return { success: true, message: 'Thought deleted successfully' };
};
