from django.contrib import admin
from .models import Doctor, Department

admin.site.register(Department)
admin.site.register(Doctor)
