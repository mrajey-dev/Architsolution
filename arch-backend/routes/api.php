<?php

use App\Http\Controllers\Api\AdminAuthController;
use App\Http\Controllers\Api\AdminResourceController;
use App\Http\Controllers\Api\BusinessLeadController;
use App\Http\Controllers\Api\ContactInquiryController;
use App\Http\Controllers\Api\MediaController;
use App\Http\Controllers\Api\SiteContentController;
use App\Http\Controllers\Api\TestimonialController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Public Website API Routes
|--------------------------------------------------------------------------
*/

Route::get('/site-content', [SiteContentController::class, 'index']);

Route::post('/contact', [ContactInquiryController::class, 'store']);

Route::prefix('business-leads')->group(function () {
    Route::post('/', [BusinessLeadController::class, 'store']);
});

Route::prefix('testimonials')->group(function () {
    Route::get('/', [TestimonialController::class, 'index']);
    Route::post('/', [TestimonialController::class, 'store']);
    Route::match(['put', 'patch', 'post'], '/{id}', [TestimonialController::class, 'update']);
    Route::delete('/{id}', [TestimonialController::class, 'destroy']);
});

/*
|--------------------------------------------------------------------------
| Admin Panel API Routes
|--------------------------------------------------------------------------
*/

Route::prefix('admin')->group(function () {
    Route::post('/login', [AdminAuthController::class, 'login']);

    Route::middleware('admin.auth')->group(function () {
        Route::get('/me', [AdminAuthController::class, 'me']);
        Route::post('/logout', [AdminAuthController::class, 'logout']);
        Route::put('/account', [AdminAuthController::class, 'updateCredentials']);

        Route::get('/dashboard', [SiteContentController::class, 'dashboard']);

        // Site sections (texts, descriptions, images, videos, contact info, footer)
        Route::get('/sections', [SiteContentController::class, 'listSections']);
        Route::put('/sections/{sectionKey}', [SiteContentController::class, 'updateSection']);

        // Media library (image & video uploads + URLs)
        Route::get('/media', [MediaController::class, 'index']);
        Route::post('/media', [MediaController::class, 'store']);
        Route::delete('/media/{id}', [MediaController::class, 'destroy']);

        // Contact form inquiries
        Route::get('/inquiries', [ContactInquiryController::class, 'index']);
        Route::patch('/inquiries/{id}', [ContactInquiryController::class, 'update']);
        Route::delete('/inquiries/{id}', [ContactInquiryController::class, 'destroy']);

        // Business lead modal inquiries
        Route::get('/business-leads', [BusinessLeadController::class, 'index']);
        Route::get('/business-leads/{id}', [BusinessLeadController::class, 'show']);
        Route::patch('/business-leads/{id}', [BusinessLeadController::class, 'updateStatus']);
        Route::delete('/business-leads/{id}', [BusinessLeadController::class, 'destroy']);

        // Generic CMS collections: services, technologies, why-us, process-steps, projects, stats, ecommerce-systems, testimonials
        Route::get('/resources/{resource}', [AdminResourceController::class, 'index']);
        Route::post('/resources/{resource}', [AdminResourceController::class, 'store']);
        Route::match(['put', 'patch'], '/resources/{resource}/{id}', [AdminResourceController::class, 'update']);
        Route::delete('/resources/{resource}/{id}', [AdminResourceController::class, 'destroy']);
    });
});
