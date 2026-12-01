<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Testimonial;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;

class TestimonialController extends Controller
{
    /**
     * Display a listing of all testimonials.
     */
    public function index(Request $request)
    {
        $clientTokens = $this->getClientTokens($request);

        $testimonials = Testimonial::orderBy('created_at', 'desc')->get()->map(function ($item) use ($clientTokens) {
            $isOwner = !empty($item->client_token) && in_array($item->client_token, $clientTokens, true);
            $canModify = $isOwner && $item->isWithinEditWindow();
            $remaining = $item->timeRemainingSeconds();

            return [
                'id' => $item->id,
                'author' => $item->author,
                'role' => $item->role,
                'company' => $item->company,
                'category' => $item->category,
                'quote' => $item->quote,
                'rating' => $item->rating,
                'verified' => (bool) $item->verified,
                'avatar' => $item->avatar_url,
                'created_at' => $item->created_at ? $item->created_at->toIso8601String() : null,
                'is_owner' => $isOwner,
                'can_modify' => $canModify,
                'time_remaining_seconds' => $remaining,
                'is_expired' => $remaining <= 0,
            ];
        });

        return response()->json([
            'success' => true,
            'data' => $testimonials,
        ]);
    }

    /**
     * Store a newly created testimonial / thought.
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'author'  => 'required|string|max:100',
            'role'    => 'required|string|max:100',
            'company' => 'nullable|string|max:150',
            'quote'   => 'required|string|min:5|max:2000',
            'rating'  => 'required|integer|between:1,5',
            'avatar'  => 'nullable', // can be uploaded file or url
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => $validator->errors()->first(),
                'errors'  => $validator->errors(),
            ], 422);
        }

        // Handle avatar upload or URL
        $avatarPath = null;
        if ($request->hasFile('avatar')) {
            $file = $request->file('avatar');
            if ($file->isValid()) {
                $uploadDir = public_path('uploads/testimonials');
                if (!File::isDirectory($uploadDir)) {
                    File::makeDirectory($uploadDir, 0755, true, true);
                }
                $filename = 'avatar_' . uniqid() . '_' . time() . '.' . $file->getClientOriginalExtension();
                $file->move($uploadDir, $filename);
                $avatarPath = 'uploads/testimonials/' . $filename;
            }
        } elseif ($request->filled('avatar_url')) {
            $avatarPath = $request->input('avatar_url');
        }

        // Generate a secure client token to identify the creator for 15 minutes
        $clientToken = $request->input('client_token') ?: Str::uuid()->toString();

        $testimonial = Testimonial::create([
            'author'       => strip_tags(trim($request->input('author'))),
            'role'         => strip_tags(trim($request->input('role'))),
            'company'      => $request->filled('company') ? strip_tags(trim($request->input('company'))) : null,
            'quote'        => strip_tags(trim($request->input('quote'))),
            'rating'       => (int) $request->input('rating', 5),
            'avatar'       => $avatarPath,
            'client_token' => $clientToken,
            'ip_address'   => $request->ip(),
        ]);

        $expiresAt = Carbon::parse($testimonial->created_at)->addMinutes(15);

        return response()->json([
            'success' => true,
            'message' => 'Your thought has been published! You have 15 minutes to edit or delete it.',
            'client_token' => $clientToken,
            'expires_at' => $expiresAt->toIso8601String(),
            'time_remaining_seconds' => 900,
            'data' => [
                'id' => $testimonial->id,
                'author' => $testimonial->author,
                'role' => $testimonial->role,
                'company' => $testimonial->company,
                'quote' => $testimonial->quote,
                'rating' => $testimonial->rating,
                'avatar' => $testimonial->avatar_url,
                'created_at' => $testimonial->created_at->toIso8601String(),
                'is_owner' => true,
                'can_modify' => true,
                'time_remaining_seconds' => 900,
            ],
        ], 201);
    }

    /**
     * Update an existing testimonial under 15 minutes only.
     */
    public function update(Request $request, $id)
    {
        $testimonial = Testimonial::find($id);

        if (!$testimonial) {
            return response()->json([
                'success' => false,
                'message' => 'Thought not found.',
            ], 404);
        }

        // Check ownership via client token
        $providedToken = $request->header('X-Client-Token') ?: $request->input('client_token');
        if (empty($providedToken) || $providedToken !== $testimonial->client_token) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized. You do not have permission to modify this thought.',
            ], 403);
        }

        // Enforce strict 15-minute limitation
        if (!$testimonial->isWithinEditWindow()) {
            return response()->json([
                'success' => false,
                'message' => 'The 15-minute modification window has expired. This thought is now permanently locked.',
            ], 403);
        }

        $validator = Validator::make($request->all(), [
            'author'  => 'required|string|max:100',
            'role'    => 'required|string|max:100',
            'company' => 'nullable|string|max:150',
            'quote'   => 'required|string|min:5|max:2000',
            'rating'  => 'required|integer|between:1,5',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => $validator->errors()->first(),
                'errors'  => $validator->errors(),
            ], 422);
        }

        // Update avatar if provided
        if ($request->hasFile('avatar')) {
            $file = $request->file('avatar');
            if ($file->isValid()) {
                $uploadDir = public_path('uploads/testimonials');
                if (!File::isDirectory($uploadDir)) {
                    File::makeDirectory($uploadDir, 0755, true, true);
                }

                // Delete old uploaded file if local
                if (!empty($testimonial->avatar) && str_starts_with($testimonial->avatar, 'uploads/')) {
                    $oldPath = public_path($testimonial->avatar);
                    if (File::exists($oldPath)) {
                        File::delete($oldPath);
                    }
                }

                $filename = 'avatar_' . uniqid() . '_' . time() . '.' . $file->getClientOriginalExtension();
                $file->move($uploadDir, $filename);
                $testimonial->avatar = 'uploads/testimonials/' . $filename;
            }
        } elseif ($request->filled('avatar_url')) {
            $testimonial->avatar = $request->input('avatar_url');
        } elseif ($request->boolean('remove_avatar')) {
            if (!empty($testimonial->avatar) && str_starts_with($testimonial->avatar, 'uploads/')) {
                $oldPath = public_path($testimonial->avatar);
                if (File::exists($oldPath)) {
                    File::delete($oldPath);
                }
            }
            $testimonial->avatar = null;
        }

        $testimonial->author = strip_tags(trim($request->input('author')));
        $testimonial->role = strip_tags(trim($request->input('role')));
        $testimonial->company = $request->filled('company') ? strip_tags(trim($request->input('company'))) : null;
        $testimonial->quote = strip_tags(trim($request->input('quote')));
        $testimonial->rating = (int) $request->input('rating', 5);
        $testimonial->save();

        $remaining = $testimonial->timeRemainingSeconds();

        return response()->json([
            'success' => true,
            'message' => 'Your thought has been updated successfully.',
            'time_remaining_seconds' => $remaining,
            'data' => [
                'id' => $testimonial->id,
                'author' => $testimonial->author,
                'role' => $testimonial->role,
                'company' => $testimonial->company,
                'quote' => $testimonial->quote,
                'rating' => $testimonial->rating,
                'avatar' => $testimonial->avatar_url,
                'created_at' => $testimonial->created_at->toIso8601String(),
                'is_owner' => true,
                'can_modify' => $remaining > 0,
                'time_remaining_seconds' => $remaining,
            ],
        ]);
    }

    /**
     * Delete an existing testimonial under 15 minutes only.
     */
    public function destroy(Request $request, $id)
    {
        $testimonial = Testimonial::find($id);

        if (!$testimonial) {
            return response()->json([
                'success' => false,
                'message' => 'Thought not found.',
            ], 404);
        }

        // Check ownership via client token
        $providedToken = $request->header('X-Client-Token') ?: $request->input('client_token');
        if (empty($providedToken) || $providedToken !== $testimonial->client_token) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized. You do not have permission to delete this thought.',
            ], 403);
        }

        // Enforce strict 15-minute limitation
        if (!$testimonial->isWithinEditWindow()) {
            return response()->json([
                'success' => false,
                'message' => 'The 15-minute deletion window has expired. This thought is now permanently locked.',
            ], 403);
        }

        // Delete uploaded file if local
        if (!empty($testimonial->avatar) && str_starts_with($testimonial->avatar, 'uploads/')) {
            $oldPath = public_path($testimonial->avatar);
            if (File::exists($oldPath)) {
                File::delete($oldPath);
            }
        }

        $testimonial->delete();

        return response()->json([
            'success' => true,
            'message' => 'Your thought was deleted successfully.',
        ]);
    }

    /**
     * Extract client tokens from header or query for identifying user-owned testimonials.
     */
    protected function getClientTokens(Request $request): array
    {
        $raw = $request->header('X-Client-Tokens') ?: $request->header('X-Client-Token') ?: $request->query('client_tokens');
        if (empty($raw)) {
            return [];
        }

        if (is_string($raw)) {
            $tokens = explode(',', $raw);
            return array_filter(array_map('trim', $tokens));
        }

        return is_array($raw) ? $raw : [];
    }
}
