from django.contrib import admin

from .models import Certification, Education, Experience, Profile, Skill


class SkillInline(admin.TabularInline):
    model = Skill
    extra = 1


class ExperienceInline(admin.StackedInline):
    model = Experience
    extra = 0


class EducationInline(admin.TabularInline):
    model = Education
    extra = 0


class CertificationInline(admin.TabularInline):
    model = Certification
    extra = 0


@admin.register(Profile)
class ProfileAdmin(admin.ModelAdmin):
    list_display = ["full_name", "title", "email"]
    inlines = [SkillInline, ExperienceInline, EducationInline, CertificationInline]
