<?php

use Illuminate\Support\Facades\Route;

// Frontend-only shell routes (sem banco de dados ou backend)
Route::view('/', 'cadastro')->name('home');
Route::view('/cadastro', 'cadastro')->name('cadastro');
Route::view('/contratar', 'cadastro')->name('contratar');
Route::fallback(fn () => view('cadastro'));
