from django.urls import path
import os
import zipfile

from django.contrib import admin, messages
from django import forms
from django.utils.html import format_html
from django.shortcuts import render, redirect
from django.core.files.base import ContentFile
import pandas as pd
from .models import (
    AboutUsOverview, 
    Appointment, 
    BannerSlide, 
    Category,
    CommitteeMember, 
    Doctor, 
    FeatureItem, 
    Department, 
    DepartmentFeature,
    MedicalReport, 
    MedicalTest, 
    Service, 
    ServiceFeature, 
    ServiceRequest, 
    Specialty,
    HospitalStat
)


class FeatureItemInline(admin.TabularInline):
    model = FeatureItem
    extra = 1


@admin.register(AboutUsOverview)
class AboutUsOverviewAdmin(admin.ModelAdmin):
    list_display = ('title_en', 'chairman_name_en')
    inlines = [FeatureItemInline]

    fieldsets = (
        ("Overview & Media", {
            'fields': ('hero_bg_image', 'hospital_video')
        }),
        ("English Content 🇬🇧", {
            'fields': ('title_en', 'subtitle_en', 'vision_text_en', 'mission_text_en')
        }),
        ("বাংলা কন্টেন্ট 🇧🇩", {
            'fields': ('title_bn', 'subtitle_bn', 'vision_text_bn', 'mission_text_bn')
        }),
        ("Chairman Message (English)", {
            'fields': ('chairman_name_en', 'chairman_role_en', 'chairman_image', 'chairman_message_en')
        }),
        ("চেয়ারম্যানের বাণী (বাংলা)", {
            'fields': ('chairman_name_bn', 'chairman_role_bn', 'chairman_message_bn')
        }),
    )

    def has_add_permission(self, request):
        if self.model.objects.exists():
            return False
        return super().has_add_permission(request)

@admin.register(CommitteeMember)
class CommitteeMemberAdmin(admin.ModelAdmin):
    list_display = ('name_en', 'role_en', 'order', 'is_active')
    list_editable = ('order', 'is_active')  # লিস্ট থেকেই সরাসরি সিরিয়াল/ক্রম পরিবর্তন করা যাবে
    list_filter = ('is_active',)
    search_fields = ('name_en', 'name_bn', 'role_en', 'role_bn')
    ordering = ('order', 'id')


class DepartmentFeatureInline(admin.TabularInline):
    model = DepartmentFeature
    extra = 1


@admin.register(Department)
class DepartmentAdmin(admin.ModelAdmin):
    # Dynamic properties doctors_count_en use kora hocche ebong missing availability_en baad dewa hoyeche
    list_display = ('name_en', 'name_bn', 'category', 'doctors_count_en', 'order')
    list_filter = ('category',)
    search_fields = ('name_en', 'name_bn', 'description_en', 'description_bn')
    inlines = [DepartmentFeatureInline]


@admin.register(Specialty)
class SpecialtyAdmin(admin.ModelAdmin):
    list_display = ('id', 'name_en', 'name_bn')
    search_fields = ('name_en', 'name_bn')


# ==============================================================================
# UPDATED BILINGUAL DOCTOR ADMIN
# ==============================================================================
@admin.register(Doctor)
class DoctorAdmin(admin.ModelAdmin):
    list_display = (
        'display_image', 
        'name_en', 
        'name_bn', 
        'position_en', 
        'get_departments', 
        'specialty', 
        'hospital_en', 
        'chamber_day_time_en', 
        'is_confirmed'
    )
    
    search_fields = (
        'name_en', 'name_bn', 
        'degrees_en', 'degrees_bn', 
        'specialty__name_en', 'specialty__name_bn',
        'hospital_en', 'hospital_bn', 
        'position_en', 'position_bn', 
        'departments__name_en', 'departments__name_bn'
    )
    
    list_filter = ('is_confirmed', 'departments', 'specialty')
    list_editable = ('is_confirmed',)
    filter_horizontal = ('departments',)
    list_per_page = 20

    fieldsets = (
        ("General Information", {
            'fields': ('image', 'departments', 'specialty', 'is_confirmed')
        }),
        ("English Details 🇬🇧", {
            'fields': ('name_en', 'degrees_en', 'position_en', 'hospital_en', 'chamber_day_time_en')
        }),
        ("বাংলা বিবরণ 🇧🇩", {
            'fields': ('name_bn', 'degrees_bn', 'position_bn', 'hospital_bn', 'chamber_day_time_bn')
        }),
    )

    def display_image(self, obj):
        if obj.image:
            return format_html(
                '<img src="{}" style="width: 45px; height: 45px; border-radius: 50%; object-fit: cover; border: 1px solid #ddd;" />', 
                obj.image.url
            )
        return "No Image"
    
    display_image.short_description = 'Picture'

    def get_departments(self, obj):
        return ", ".join([dept.name_en for dept in obj.departments.all()])
    
    get_departments.short_description = 'Departments'


@admin.register(Appointment)
class AppointmentAdmin(admin.ModelAdmin):
    list_display = ('patient_name', 'phone', 'doctor', 'date', 'time_slot', 'created_at')
    list_filter = ('date', 'time_slot', 'doctor')
    search_fields = ('patient_name', 'phone', 'doctor__name_en', 'doctor__name_bn')
    readonly_fields = ('created_at',)


class ServiceFeatureInline(admin.TabularInline):
    model = ServiceFeature
    extra = 1


@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
    list_display = ('title_en', 'title_bn', 'category', 'theme_color')
    list_filter = ('category',)
    search_fields = ('title_en', 'title_bn', 'short_desc_en', 'short_desc_bn')
    inlines = [ServiceFeatureInline]


@admin.register(ServiceRequest)
class ServiceRequestAdmin(admin.ModelAdmin):
    list_display = ('name', 'phone', 'service', 'created_at')
    search_fields = ('name', 'phone')
    readonly_fields = ('created_at',)


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ('id', 'name_en', 'name_bn')
    search_fields = ('name_en', 'name_bn')


# 🟢 ১. Bulk Upload Form (Excel + ZIP)
class BulkReportUploadForm(forms.Form):
    excel_file = forms.FileField(label="Select Excel (.xlsx) File / এক্সেল ফাইল")
    zip_file = forms.FileField(label="Select PDFs Archive (.zip) File / জিপ ফাইল")


@admin.register(MedicalTest)
class MedicalTestAdmin(admin.ModelAdmin):
    list_display = ('name_en', 'name_bn', 'category', 'report_time_en', 'created_at')
    list_filter = ('category', 'created_at')
    search_fields = ('name_en', 'name_bn', 'description_en', 'description_bn')


@admin.register(BannerSlide)
class BannerSlideAdmin(admin.ModelAdmin):
    list_display = ('id', 'display_image')

    def display_image(self, obj):
        if obj.image:
            return format_html('<img src="{}" style="width: 100px; height: 50px; object-fit: cover; border-radius: 4px;" />', obj.image.url)
        return "No Image"
    
    display_image.short_description = 'Slide Image'


@admin.register(HospitalStat)
class HospitalStatAdmin(admin.ModelAdmin):
    list_display = ('title_en', 'title_bn', 'count')


# 🟢 1. Simple Excel Upload Form
class BulkReportUploadForm(forms.Form):
    excel_file = forms.FileField(
        label="Select Excel (.xlsx / .xls) File / এক্সেল ফাইল সিলেক্ট করুন", 
        required=True
    )


# 🟢 2. MedicalReportAdmin Class
@admin.register(MedicalReport)
class MedicalReportAdmin(admin.ModelAdmin):
    list_display = (
        'patient_id', 
        'patient_name_en', 
        'patient_name_bn', 
        'mobile_number', 
        'test_name_en', 
        'status', 
        'report_date'
    )
    list_filter = ('status', 'report_date')
    search_fields = ('patient_id', 'mobile_number', 'patient_name_en', 'patient_name_bn')
    readonly_fields = ('created_at', 'updated_at')
    
    change_list_template = "admin/medicalreport_changelist.html"

    # Custom Admin URL
    def get_urls(self):
        urls = super().get_urls()
        custom_urls = [
            path('bulk-upload-reports/', self.admin_site.admin_view(self.bulk_upload_view), name='bulk-upload-reports'),
        ]
        return custom_urls + urls

    # Excel Upload Processing View
    def bulk_upload_view(self, request):
        if request.method == "POST":
            form = BulkReportUploadForm(request.POST, request.FILES)
            if form.is_valid():
                excel_file = request.FILES['excel_file']

                try:
                    df = pd.read_excel(excel_file)
                    success_count = 0

                    for _, row in df.iterrows():
                        pid = str(row['patient_id']).strip()
                        mobile = str(row['mobile_number']).strip()
                        name_en = str(row['patient_name_en']).strip()
                        name_bn = str(row['patient_name_bn']).strip()
                        test_en = str(row['test_name_en']).strip()
                        test_bn = str(row['test_name_bn']).strip()
                        doc_en = str(row.get('doctor_name_en', '')).strip()
                        doc_bn = str(row.get('doctor_name_bn', '')).strip()
                        status_val = str(row.get('status', 'Ready')).strip()
                        rep_date = str(row['report_date']).strip()

                        # Patient ID দিয়ে Database-এ update বা auto-create করা
                        MedicalReport.objects.update_or_create(
                            patient_id=pid,
                            defaults={
                                'mobile_number': mobile,
                                'patient_name_en': name_en,
                                'patient_name_bn': name_bn,
                                'test_name_en': test_en,
                                'test_name_bn': test_bn,
                                'doctor_name_en': doc_en if doc_en != 'nan' else '',
                                'doctor_name_bn': doc_bn if doc_bn != 'nan' else '',
                                'status': status_val if status_val in ['Pending', 'Ready', 'Delivered'] else 'Ready',
                                'report_date': rep_date
                            }
                        )
                        success_count += 1

                    messages.success(request, f"🎉 সফলভাবে {success_count} টি পেশেন্টের মেডিকেল রিপোর্ট এক্সেল থেকে আপলোড হয়েছে!")
                    opts = self.model._meta
                    return redirect(f"admin:{opts.app_label}_{opts.model_name}_changelist")

                except Exception as e:
                    messages.error(request, f"❌ ফাইল প্রসেস করতে সমস্যা হয়েছে: {str(e)}")
        else:
            form = BulkReportUploadForm()

        context = {
            'form': form,
            'title': 'Excel Bulk Report Upload',
            'opts': self.model._meta,
        }
        return render(request, 'admin/bulk_upload_form.html', context)
