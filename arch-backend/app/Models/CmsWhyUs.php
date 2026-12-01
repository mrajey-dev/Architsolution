<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CmsWhyUs extends Model
{
    protected $table = 'cms_why_us';

    protected $fillable = [
        'title',
        'description',
        'icon_name',
        'sort_order',
        'is_active',
    ];

    protected $casts = [
        'sort_order' => 'integer',
        'is_active' => 'boolean',
    ];
}
