import { API_BASE_URL } from './apiConfig';

export const fetchSiteContent = async () => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 5000);

  try {
    const response = await fetch(`${API_BASE_URL}/site-content`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal: controller.signal
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const result = await response.json();
    if (result?.success && result?.data) {
      return result.data;
    }
    throw new Error('Invalid site content response');
  } finally {
    clearTimeout(timeoutId);
  }
};
