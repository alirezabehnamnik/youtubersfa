<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateYoutubersTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('youtubers', function (Blueprint $table) {
            $table->id();
            $table->integer('code');
            $table->string('title');
            $table->string('avatar');
            $table->bigInteger('subs')->nullable();
            $table->bigInteger('views')->nullable();
            $table->longText('desc');
            $table->string('url');
            $table->string('games')->nullable();
            $table->unsignedBigInteger('category_id');
            $table->foreign('category_id')->references('id')->on('categories');
            $table->unsignedSmallInteger('is_top')->default(0);
            $table->unsignedSmallInteger('is_vip')->default(0);
            $table->string('region');
            $table->string('twitch')->nullable();
            $table->string('aparat')->nullable();
            $table->string('instagram')->nullable();
            $table->string('twitter')->nullable();
            $table->unsignedSmallInteger('enabled')->default(1);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('youtubers');
    }
}
