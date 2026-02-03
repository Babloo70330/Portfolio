# admin.py
from django.contrib import admin
from .models import*

@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ('title', 'project_link', 'created_at')
    prepopulated_fields = {"slug": ("title",)}






@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = (
        'name',
        'phone',
        'email',
        'subject',
        'created_at'
    )

    search_fields = (
        'name',
        'phone',
        'email',
        'subject'
    )

    list_filter = (
        'created_at',
    )

    ordering = ('-created_at',)

    readonly_fields = ('created_at',)

    fieldsets = (
        ('User Information', {
            'fields': ('name', 'email', 'phone')
        }),
        ('Message Details', {
            'fields': ('subject', 'message')
        }),
        ('System Info', {
            'fields': ('created_at',)
        }),
    )
