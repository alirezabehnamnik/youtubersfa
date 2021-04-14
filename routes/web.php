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


Auth::routes();

Route::get('/', 'HomeController@index')->name('home');
Route::get('/contactus', 'HomeController@contactus')->name('contact');
Route::get('/request', 'HomeController@request')->name('request');
Route::post('/request', 'HomeController@requestSave')->name('request_save');
Route::get('/s/', 'HomeController@search')->name('search');
Route::get('/r/{url}', 'HomeController@redirect')->name('redirect');
Route::get('/category/{id}','HomeController@showCategory')->name('categories');
Route::get('/tags/{id}','HomeController@showTag')->name('tags');

// Get Tags base on category
Route::get('/cat/{id}','AdminController@getTags');

// Admin Route
Route::group(['prefix' => 'admin'] , function() {
    Route::get('/', function () {
      if (Auth::user()) {
        return redirect('admin/youtubers');
      } else {
        return redirect('login');
      }
    });
    // Requests
    Route::group(['prefix' => 'requests', 'middleware' => 'auth'] , function() {
        Route::get('/' , 'AdminController@requests')->name('admin_requests');
        Route::get('/a/{url}' , 'AdminController@approveRequest')->name('admin_approve_request');
        Route::post('/a/save' , 'AdminController@approveRequestSave')->name('admin_approve_request_save');
        Route::get('/r/{url}' , 'AdminController@rejectRequest')->name('admin_reject_request');
    });
    // Youtubers
    Route::group(['prefix' => 'youtubers', 'middleware' => 'auth'] , function() {
        Route::get('/' , 'AdminController@youtubers')->name('admin_yt');
        Route::get('/t/{id}' , 'AdminController@youtubersTop')->name('admin_yt_top');
        Route::get('/ut/{id}' , 'AdminController@youtubersUnTop')->name('admin_yt_utop');
        Route::get('/v/{id}' , 'AdminController@youtubersVip')->name('admin_yt_vip');
        Route::get('/uv/{id}' , 'AdminController@youtubersUnVip')->name('admin_yt_uvip');
        Route::get('/r/{id}' , 'AdminController@youtubersDelete')->name('admin_yt_delete');
        Route::get('/a/{id}' , 'AdminController@youtubersActive')->name('admin_yt_active');
    });
    // Synchronize
    Route::group(['prefix' => 'sync', 'middleware' => 'auth'] , function() {
        Route::get('/' , 'AdminController@sync')->name('admin_sync');
        Route::get('/s' , 'AdminController@syncStart')->name('admin_sync_start');
    });
    // Manage
    Route::group(['prefix' => 'manage', 'middleware' => 'auth'] , function() {
        Route::get('/' , 'AdminController@showManage')->name('admin_manage');
        Route::group(['prefix' => 'cats', 'middleware' => 'auth'] , function() {
            Route::get('/' , 'AdminController@showCats')->name('admin_cats');
            Route::get('/d/{id}/{status}' , 'AdminController@toggleCat')->name('admin_tcat');
            Route::get('/e/{id}' , 'AdminController@editCat')->name('admin_ecat');
            Route::post('/e/save' , 'AdminController@saveEditCat')->name('admin_save_ecat');
        });
        Route::group(['prefix' => 'tags', 'middleware' => 'auth'] , function() {
            Route::get('/' , 'AdminController@showTags')->name('admin_tags');
            Route::get('/d/{id}/{status}' , 'AdminController@toggleTag')->name('admin_ttag');
            Route::get('/e/{id}' , 'AdminController@editTag')->name('admin_etag');
            Route::post('/e/save' , 'AdminController@saveEditTag')->name('admin_save_etag');
        });
    });
});
