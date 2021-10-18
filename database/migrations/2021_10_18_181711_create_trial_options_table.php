<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateTrialOptionsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('trial_options', function (Blueprint $table) {
            $table->id();
            $table->foreignId('trial_id')->constrained('trials')->onDelete('cascade')->onUpdate('cascade');
            $table->string('title');
            $table->string('description')->nullable();
            $table->foreignId('user_type_id')->constrained('user_types')->onDelete('cascade')->onUpdate('cascade');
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
        Schema::dropIfExists('trial_options');
    }
}
