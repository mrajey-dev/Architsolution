<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CmsMediaPost extends Model
{
    protected $table = 'cms_media_posts';

    protected $fillable = [
        'title',
        'description',
        'media_type',
        'media_url',
        'thumbnail_url',
        'badge',
        'link_url',
        'sort_order',
        'is_active',
    ];

    protected $casts = [
        'sort_order' => 'integer',
        'is_active' => 'boolean',
    ];
}
