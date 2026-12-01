<?php

namespace App\Models;

use Carbon\Carbon;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Testimonial extends Model
{
    use HasFactory;

    protected $table = 'testimonials';

    protected $fillable = [
        'author',
        'role',
        'company',
        'category',
        'quote',
        'rating',
        'verified',
        'avatar',
        'client_token',
        'ip_address',
    ];

    protected $casts = [
        'rating' => 'integer',
        'verified' => 'boolean',
    ];

    protected $appends = [
        'avatar_url',
    ];

    /**
     * Get computed avatar URL.
     */
    public function getAvatarUrlAttribute(): ?string
    {
        if (empty($this->avatar)) {
            return null;
        }

        if (str_starts_with($this->avatar, 'http://') || str_starts_with($this->avatar, 'https://')) {
            return $this->avatar;
        }

        return url($this->avatar);
    }

    /**
     * Check if the testimonial is still within the 15-minute modification window.
     */
    public function isWithinEditWindow(): bool
    {
        return Carbon::now()->lte(Carbon::parse($this->created_at)->addMinutes(15));
    }

    /**
     * Calculate remaining time in seconds for the 15-minute window.
     */
    public function timeRemainingSeconds(): int
    {
        $expiryTime = Carbon::parse($this->created_at)->addMinutes(15);
        $diff = Carbon::now()->diffInSeconds($expiryTime, false);
        return max(0, (int) $diff);
    }
}
