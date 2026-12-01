<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // Admin role flag on users
        if (!Schema::hasColumn('users', 'is_admin')) {
            Schema::table('users', function (Blueprint $table) {
                $table->boolean('is_admin')->default(false)->after('password');
            });
        }

        // Personal API tokens for Admin authentication
        Schema::create('admin_tokens', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
            $table->string('name')->default('admin-panel');
            $table->string('token_hash', 64)->unique();
            $table->timestamp('last_used_at')->nullable();
            $table->timestamp('expires_at')->nullable();
            $table->timestamps();
        });

        // Section-based site settings & copy (texts, descriptions, images, videos, links)
        Schema::create('site_sections', function (Blueprint $table) {
            $table->id();
            $table->string('section_key', 80)->unique();
            $table->string('title', 150);
            $table->json('content');
            $table->timestamps();
        });

        // Media library (uploaded images/videos and external media URLs)
        Schema::create('media_assets', function (Blueprint $table) {
            $table->id();
            $table->string('title', 200);
            $table->enum('type', ['image', 'video'])->default('image');
            $table->enum('source_type', ['upload', 'url'])->default('upload');
            $table->string('file_path', 500)->nullable();
            $table->string('url', 1000);
            $table->string('mime_type', 120)->nullable();
            $table->unsignedBigInteger('file_size')->nullable();
            $table->string('alt_text', 255)->nullable();
            $table->timestamps();
        });

        // Core Services
        Schema::create('cms_services', function (Blueprint $table) {
            $table->id();
            $table->string('step', 40)->default('OPTION 01');
            $table->string('number', 20)->default('01');
            $table->string('title', 180);
            $table->string('subtitle', 220)->nullable();
            $table->text('description');
            $table->string('icon_name', 60)->default('Monitor');
            $table->string('color', 30)->default('#4f46e5');
            $table->string('glow_color', 60)->default('rgba(79, 70, 229, 0.25)');
            $table->json('features')->nullable();
            $table->json('tech_stack')->nullable();
            $table->string('image_url', 500)->nullable();
            $table->string('video_url', 500)->nullable();
            $table->integer('sort_order')->default(0);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        // Core Technology Stack Nodes
        Schema::create('cms_technologies', function (Blueprint $table) {
            $table->id();
            $table->string('step', 20)->default('01');
            $table->string('name', 180);
            $table->string('subtitle', 220)->nullable();
            $table->text('description');
            $table->string('icon_name', 60)->default('Layout');
            $table->json('techs')->nullable();
            $table->integer('sort_order')->default(0);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        // Why Choose Us Items
        Schema::create('cms_why_us', function (Blueprint $table) {
            $table->id();
            $table->string('title', 180);
            $table->text('description');
            $table->string('icon_name', 60)->default('ShieldCheck');
            $table->integer('sort_order')->default(0);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        // Delivery Process Steps
        Schema::create('cms_process_steps', function (Blueprint $table) {
            $table->id();
            $table->string('number', 20)->default('01');
            $table->string('title', 150);
            $table->text('description');
            $table->string('icon_name', 60)->default('Compass');
            $table->integer('sort_order')->default(0);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        // Client Portfolio / Projects Showcase
        Schema::create('cms_projects', function (Blueprint $table) {
            $table->id();
            $table->enum('group_type', ['active', 'prospect'])->default('active');
            $table->string('name', 150);
            $table->string('role', 180)->nullable();
            $table->string('url', 255)->nullable();
            $table->string('avatar', 500)->nullable();
            $table->string('image_url', 500)->nullable();
            $table->string('video_url', 500)->nullable();
            $table->string('tag', 80)->nullable();
            $table->string('status_label', 100)->nullable();
            $table->string('project_title', 200);
            $table->string('metrics', 120)->nullable();
            $table->text('impact')->nullable();
            $table->json('tech')->nullable();
            $table->integer('sort_order')->default(0);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        // Track Record Stats
        Schema::create('cms_stats', function (Blueprint $table) {
            $table->id();
            $table->decimal('value', 10, 2)->default(0);
            $table->string('suffix', 20)->default('+');
            $table->string('label', 150);
            $table->string('description', 300)->nullable();
            $table->integer('sort_order')->default(0);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        // Specialized Enterprise & E-Commerce Systems (/ecommerce)
        Schema::create('cms_ecommerce_systems', function (Blueprint $table) {
            $table->id();
            $table->string('slug', 120)->unique();
            $table->string('title', 200);
            $table->string('category', 120);
            $table->string('icon_name', 60)->default('ShoppingBag');
            $table->text('short_desc');
            $table->text('full_desc');
            $table->json('features')->nullable();
            $table->json('tech_stack')->nullable();
            $table->string('metrics', 150)->nullable();
            $table->string('ideal_for', 255)->nullable();
            $table->string('image_url', 500)->nullable();
            $table->string('video_url', 500)->nullable();
            $table->integer('sort_order')->default(0);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        // Contact Form Inquiries
        Schema::create('contact_inquiries', function (Blueprint $table) {
            $table->id();
            $table->string('reference_id', 40)->unique();
            $table->string('name');
            $table->string('email')->index();
            $table->string('phone', 60)->nullable();
            $table->string('company')->nullable();
            $table->string('service')->nullable();
            $table->text('project_details');
            $table->string('source', 60)->default('contact_form');
            $table->enum('status', ['new', 'contacted', 'in_discussion', 'resolved', 'archived'])->default('new');
            $table->text('admin_notes')->nullable();
            $table->string('ip_address', 45)->nullable();
            $table->timestamps();
        });

        // Enhance business_leads & testimonials for admin management
        if (Schema::hasTable('business_leads') && !Schema::hasColumn('business_leads', 'admin_notes')) {
            Schema::table('business_leads', function (Blueprint $table) {
                $table->text('admin_notes')->nullable()->after('status');
            });
        }

        if (Schema::hasTable('testimonials')) {
            Schema::table('testimonials', function (Blueprint $table) {
                if (!Schema::hasColumn('testimonials', 'category')) {
                    $table->string('category', 100)->nullable()->after('company');
                }
                if (!Schema::hasColumn('testimonials', 'verified')) {
                    $table->boolean('verified')->default(true)->after('rating');
                }
            });
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('contact_inquiries');
        Schema::dropIfExists('cms_ecommerce_systems');
        Schema::dropIfExists('cms_stats');
        Schema::dropIfExists('cms_projects');
        Schema::dropIfExists('cms_process_steps');
        Schema::dropIfExists('cms_why_us');
        Schema::dropIfExists('cms_technologies');
        Schema::dropIfExists('cms_services');
        Schema::dropIfExists('media_assets');
        Schema::dropIfExists('site_sections');
        Schema::dropIfExists('admin_tokens');

        if (Schema::hasColumn('users', 'is_admin')) {
            Schema::table('users', function (Blueprint $table) {
                $table->dropColumn('is_admin');
            });
        }
        if (Schema::hasColumn('business_leads', 'admin_notes')) {
            Schema::table('business_leads', function (Blueprint $table) {
                $table->dropColumn('admin_notes');
            });
        }
    }
};
