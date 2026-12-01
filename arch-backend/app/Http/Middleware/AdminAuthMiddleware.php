<?php

namespace App\Http\Middleware;

use App\Models\AdminToken;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class AdminAuthMiddleware
{
    public function handle(Request $request, Closure $next): Response
    {
        $rawToken = $request->bearerToken() ?: $request->header('X-Admin-Token');

        if (empty($rawToken)) {
            return response()->json([
                'success' => false,
                'message' => 'Authentication required.',
            ], 401);
        }

        $tokenHash = hash('sha256', $rawToken);
        $adminToken = AdminToken::with('user')->where('token_hash', $tokenHash)->first();

        if (!$adminToken || !$adminToken->user || !$adminToken->user->is_admin) {
            return response()->json([
                'success' => false,
                'message' => 'Invalid or unauthorized admin token.',
            ], 401);
        }

        if ($adminToken->expires_at && $adminToken->expires_at->isPast()) {
            $adminToken->delete();
            return response()->json([
                'success' => false,
                'message' => 'Session expired. Please sign in again.',
            ], 401);
        }

        $adminToken->forceFill(['last_used_at' => now()])->save();

        $request->attributes->set('admin_token', $adminToken);
        $request->setUserResolver(fn () => $adminToken->user);

        return $next($request);
    }
}
