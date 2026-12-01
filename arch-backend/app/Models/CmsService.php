<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CmsService extends Model
{
    protected $table = 'cms_services';

    protected $fillable = [
        'step',
        'number',
        'title',
        'subtitle',
        'description',
        'icon_name',
        'color',
        'glow_color',
        'features',
        'tech_stack',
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
