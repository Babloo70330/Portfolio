from django import forms
from .models import ContactMessage
import re

class ContactForm(forms.ModelForm):

    class Meta:
        model = ContactMessage
        fields = ['name', 'email', 'phone', 'subject', 'message']
        widgets = {
            'name': forms.TextInput(attrs={
                'placeholder': 'Your Name',
                'class': 'mh-input'
            }),
            'email': forms.EmailInput(attrs={
                'placeholder': 'Your Email',
                'class': 'mh-input'
            }),
            'phone': forms.TextInput(attrs={
                'placeholder': 'Phone Number',
                'class': 'mh-input'
            }),
            'subject': forms.TextInput(attrs={
                'placeholder': 'Subject',
                'class': 'mh-input'
            }),
            'message': forms.Textarea(attrs={
                'placeholder': 'Your Message',
                'rows': 4,
                'class': 'mh-input'
            }),
        }

    def clean_name(self):
        name = self.cleaned_data.get('name')
        if not re.match(r'^[A-Za-z\s]+$', name):
            raise forms.ValidationError("Only letters allowed in name.")
        return name

    def clean_phone(self):
        phone = self.cleaned_data.get('phone')
        if not phone.isdigit():
            raise forms.ValidationError("Only numbers allowed.")
        if len(phone) < 10 or len(phone) > 12:
            raise forms.ValidationError("Phone must be 10–12 digits.")
        return phone
