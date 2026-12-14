<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('contact_messages', function (Blueprint $table) {

            $table->string('name', 100)->after('id');
            $table->string('email')->after('name');
            $table->string('subject', 200)->after('email');
            $table->text('message')->after('subject');
            $table->boolean('is_read')->default(false)->after('message');

        });
    }

    public function down(): void
    {
        Schema::table('contact_messages', function (Blueprint $table) {

            $table->dropColumn([
                'name',
                'email',
                'subject',
                'message',
                'is_read',
            ]);

        });
    }
};