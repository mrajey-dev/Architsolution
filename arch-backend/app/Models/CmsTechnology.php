<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CmsTechnology extends Model
{
    protected $table = 'cms_technologies';

    protected $fillable = [
        'step',
        'name',
        'subtitle',
        'description',
        'icon_name',
        'techs',
        'sort_order',
        'is_active',
    ];

    protected $casts = [
        'techs' => 'array',
        'sort_order' => 'integer',
        'is_active' => 'boolean',
    ];
}
