<?php

use Illuminate\Support\Facades\Route;

// Frontend-only shell routes (sem banco de dados ou backend — compatível com route:cache)
Route::view('/', 'cadastro')->name('home');
Route::view('/cadastro', 'cadastro')->name('cadastro');
Route::view('/contratar', 'cadastro')->name('contratar');
Route::view('/{any}', 'cadastro')->where('any', '.*');
