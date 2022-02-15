<?php

use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

Route::get('/ccareza', function() {
    $exitCode = Artisan::call('cache:clear');
})->middleware('admin');

// Shop Routes
Route::group(['prefix' => 'shop'] , function() {
    Route::get('/' , 'Shop\MainController@show')->name('shop');
});

// Profile Routes
Route::group(['domain' => 'ticket.localhost'], function() {
  Route::group(['prefix' => 'ticket', 'middleware' => 'auth'] , function() {
      Route::get('/' , 'Main\TicketController@show')->name('ticket');
      Route::get('/search' , 'Main\TicketController@search')->name('ticket_search');
      Route::get('/create' , 'Main\TicketController@new')->name('ticket_new');
      Route::post('/create' , 'Main\TicketController@newSave')->name('ticket_new_save');
      Route::get('/{id}' , 'Main\TicketController@showTicket')->name('ticket_show');
      Route::post('/{id}/save' , 'Main\TicketController@saveAnswer')->name('ticket_save_answer');
      Route::get('/close/{id}' , 'Main\TicketController@closeTicket')->name('ticket_close');
  });
});

// Farsi Routes
Route::get('/', 'Main\FarsiController@index')->name('home');
Route::get('/s/', 'Main\FarsiController@search')->name('search');
Route::get('/r/{id}-{type}', 'Main\FarsiController@redirect')->name('redirect');
Route::get('/category/{id}','Main\FarsiController@showCategory')->name('categories');
Route::get('/fav/{id}','Main\FarsiController@toggleFav')->name('favorite');
Route::get('/rate/{id}-{type}','Main\FarsiController@rate')->name('rate');
  // Tabs
  Route::get('/contactus', 'Main\FarsiController@contactus')->name('contact');
  Route::get('/request', 'Main\FarsiController@request')->name('request');
  Route::post('/request', 'Main\FarsiController@requestSave')->name('request_save');
// User Activities
Route::get('/{id}/activities','Main\FarsiController@showActivities')->name('activities');

// English Routes
Route::get('/en', 'Main\EnglishController@index')->name('en_home');
Route::get('/en/s/', 'Main\EnglishController@search')->name('en_search');
Route::get('/en/category/{id}','Main\EnglishController@showCategory')->name('en_categories');

// Profile Routes
Route::group(['prefix' => 'profile', 'middleware' => 'auth'] , function() {
    Route::get('/' , 'Auth\ProfileController@index')->name('profile');
    Route::post('/change_password' , 'Auth\ProfileController@changePasswordSave')->name('changepw_save');
    Route::get('/channel/edit' , 'Auth\ProfileController@showChannelEdit')->name('yt_channel');
    Route::post('/channel/edit' , 'Auth\ProfileController@saveChannelEdit')->name('yt_save_channel');
    Route::get('/video/upload' , 'Main\UploadController@showUpload')->name('upload');
    Route::post('/video/upload/save' , 'Main\UploadController@saveUpload')->name('save_upload');

    // OAuth
    Route::get('/auth', 'Auth\OAuthController@auth')->name('auth');
    Route::get('/disconnect/auth', 'Auth\OAuthController@disconnect')->name('deauth');
    Route::get('/auth/back', 'Auth\OAuthController@authback');
});

// Profile Routes
Route::group(['prefix' => 'store'] , function() {
    Route::get('/' , 'Main\StoreController@index')->name('store');
    Route::get('/purchase/{id}' , 'Main\StoreController@purchase')->name('store_purchase');
    Route::post('/pay' , 'Main\StoreController@pay')->name('store_pay');
    Route::post('/pay/back' , 'Main\StoreController@payBack')->name('store_pay_back');
});

// Admin Route
Route::group(['prefix' => 'admin'] , function() {
  Route::get('/', function () {
    if (Auth::guard('admins')->user()) {
      return redirect('admin/manage');
    } else {
      return redirect('admin/login');
    }
  });

    // Common Routes
    Route::get('/login' , 'Admin\LoginController@showLogin')->name('admin_show_login');
    Route::post('/login' , 'Admin\LoginController@login')->name('admin_login');
    Route::post('/logout' , 'Admin\LoginController@logout')->name('admin_logout');

    // Requests
    Route::group(['prefix' => 'requests', 'middleware' => 'admin'] , function() {
        Route::get('/' , 'Admin\RequestController@requests')->name('admin_requests');
        Route::get('/a/{url}' , 'Admin\RequestController@approveRequest')->name('admin_approve_request');
        Route::post('/a/save' , 'Admin\RequestController@approveRequestSave')->name('admin_approve_request_save');
        Route::get('/r/{url}' , 'Admin\RequestController@rejectRequest')->name('admin_reject_request');
    });
    // Youtubers
    Route::group(['prefix' => 'youtubers', 'middleware' => 'admin'] , function() {
        Route::get('/' , 'Admin\YoutubersController@youtubers')->name('admin_yt_fa');
        Route::get('/search' , 'Admin\YoutubersController@searchFa')->name('admin_yt_fa_search');
        Route::get('/en' , 'Admin\YoutubersController@youtubersEn')->name('admin_yt_en');
        Route::get('/en/search' , 'Admin\YoutubersController@searchEn')->name('admin_yt_en_search');
        Route::get('/t/{id}' , 'Admin\YoutubersController@youtubersTop')->name('admin_yt_top');
        Route::get('/ut/{id}' , 'Admin\YoutubersController@youtubersUnTop')->name('admin_yt_utop');
        Route::get('/v/{id}' , 'Admin\YoutubersController@youtubersVip')->name('admin_yt_vip');
        Route::get('/uv/{id}' , 'Admin\YoutubersController@youtubersUnVip')->name('admin_yt_uvip');
        Route::get('/r/{id}' , 'Admin\YoutubersController@youtubersDelete')->name('admin_yt_delete');
        Route::get('/a/{id}' , 'Admin\YoutubersController@youtubersActive')->name('admin_yt_active');
        Route::get('/activities/{id}' , 'Admin\YoutubersController@showCounts')->name('admin_yt_counts');
    });
    // Synchronize
    Route::group(['prefix' => 'sync', 'middleware' => 'admin'] , function() {
        Route::get('/' , 'Admin\SyncController@sync')->name('admin_sync');
        Route::get('/s' , 'Admin\SyncController@syncStart')->name('admin_sync_start');
        Route::get('/as' , 'Admin\SyncController@activitySync')->name('admin_activity_sync_start');
    });
    // Manage
    Route::group(['prefix' => 'manage', 'middleware' => 'admin'] , function() {
        Route::get('/' , 'Admin\AdminController@showManage')->name('admin_manage');
        Route::group(['prefix' => 'cats', 'middleware' => 'admin'] , function() {
            Route::get('/' , 'Admin\AdminController@showCats')->name('admin_cats');
            Route::get('/d/{id}/{status}' , 'Admin\AdminController@toggleCat')->name('admin_tcat');
            Route::get('/e/{id}' , 'Admin\AdminController@editCat')->name('admin_ecat');
            Route::post('/e/save' , 'Admin\AdminController@saveEditCat')->name('admin_save_ecat');
            Route::get('/add' , 'Admin\AdminController@addCat')->name('admin_acat');
            Route::post('/a/save' , 'Admin\AdminController@saveAddCat')->name('admin_save_acat');
        });
        Route::group(['prefix' => 'users', 'middleware' => 'admin'] , function() {
            Route::get('/' , 'Admin\UserController@show')->name('admin_users');
            Route::get('/search' , 'Admin\UserController@search')->name('admin_users_search');
            Route::get('/vip/{id}' , 'Admin\UserController@editVip')->name('admin_edit_vip');
            Route::post('/vip/save' , 'Admin\UserController@saveEditVip')->name('admin_save_edit_vip');
        });
        Route::group(['prefix' => 'games', 'middleware' => 'admin'] , function() {
            Route::get('/' , 'Admin\AdminController@showGames')->name('admin_games');
            Route::get('/d/{id}/{status}' , 'Admin\AdminController@toggleGame')->name('admin_tgame');
            Route::get('/e/{id}' , 'Admin\AdminController@editGame')->name('admin_egame');
            Route::post('/e/save' , 'Admin\AdminController@saveEditGame')->name('admin_save_egame');
            Route::get('/add' , 'Admin\AdminController@addGame')->name('admin_agame');
            Route::post('/a/save' , 'Admin\AdminController@saveAddGame')->name('admin_save_agame');
        });
    });
    Route::group(['prefix' => 'ticket', 'middleware' => 'admin'] , function() {
        Route::get('/new' , 'Admin\TicketController@showCreate')->name('admin_ticket_new');
        Route::post('/new' , 'Admin\TicketController@saveCreate')->name('admin_ticket_new_save');
        Route::get('/s/{status}' , 'Admin\TicketController@show')->name('admin_ticket');
        Route::get('/s/{status}/search' , 'Admin\TicketController@search')->name('admin_ticket_search');
        Route::get('/show/{id}' , 'Admin\TicketController@showTicket')->name('admin_ticket_show');
        Route::post('/show/{id}/save' , 'Admin\TicketController@saveAnswer')->name('admin_ticket_save_answer');
        Route::get('/close/{id}' , 'Admin\TicketController@closeTicket')->name('admin_ticket_close');
    });
});

// Authentication Routes...
Route::get('login', 'Auth\LoginController@showLoginForm')->name('login');
Route::post('login', 'Auth\LoginController@login');
Route::post('logout', 'Auth\LoginController@logout')->name('logout');

// Registration Routes...
Route::get('register', 'Auth\RegisterController@showRegistrationForm')->name('register');
Route::post('register', 'Auth\RegisterController@register');

// Password Reset Routes...
Route::get('password/reset', 'Auth\ForgotPasswordController@showLinkRequestForm')->name('password.request');
Route::post('password/email', 'Auth\ForgotPasswordController@sendResetLinkEmail')->name('password.email');
Route::get('password/reset/{token}', 'Auth\ResetPasswordController@showResetForm')->name('password.reset');
Route::post('password/reset', 'Auth\ResetPasswordController@reset');
