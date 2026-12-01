<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CmsEcommerceSystem extends Model
{
    protected $table = 'cms_ecommerce_systems';

    protected $fillable = [
        'slug',
        'title',
        'category',
        'icon_name',
        'short_desc',
        'full_desc',
        'features',
        'tech_stack',
        'metrics',
        'ideal_for',
        'image_url',
        'video_url',
        'sort_order',
        'is_active',
    ];

    protected $casts = [
        'features' => 'array',
        'tech_stack' => 'array',
        'sort_order' => 'integer',
        'is_active' => 'boolean',
    ];
}
