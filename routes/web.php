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

// Admin Route
Route::group(['prefix' => 'admin'] , function() {
    Route::get('/', function () {
      if (Auth::user()) {
        return redirect('admin/panel');
      } else {
        return redirect('admin/login');
      }
    });
    Route::get('/login' , 'AdminController@showLogin')->name('admin_show_login');
    Route::post('/login' , 'AdminController@login')->name('admin_login');
    Route::post('/logout' , 'AdminController@logout')->name('admin_logout');
    Route::get('/panel' , 'AdminController@index')->name('admin_panel')->middleware('admin');
    // Requests
    Route::group(['prefix' => 'requests'] , function() {
        Route::get('/' , 'AdminController@requests')->name('admin_requests');
        Route::get('/a/{url}' , 'AdminController@approveRequest')->name('admin_approve_request');
        Route::post('/a/save' , 'AdminController@approveRequestSave')->name('admin_approve_request_save');
        Route::get('/r/{url}' , 'AdminController@rejectRequest')->name('admin_reject_request');
    });
});
