<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateActivitiesTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('activities', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('youtuber_id');
            $table->foreign('youtuber_id')->references('id')->on('youtubers');
            $table->string('publishedAt');
            $table->string('title');
            $table->longText('description');
            $table->string('videoId');
            $table->Integer('views')->nullable();
            $table->Integer('likes')->nullable();
            $table->Integer('dislikes')->nullable();
            $table->Integer('comments')->nullable();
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
        Schema::dropIfExists('activities');
    }
}
