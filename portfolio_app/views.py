# views.py
from django.shortcuts import render,redirect, get_object_or_404
from .models import Project
from django.core.mail import send_mail
from django.conf import settings
from .forms import ContactForm

# Index page (already exists)
def index(request):
    projects = Project.objects.all().order_by("-created_at")[:6]

    if request.method == "POST":
        form = ContactForm(request.POST)
        if form.is_valid():
            contact = form.save()  # DB save

            # 📧 EMAIL CONTENT
            subject = f"New Contact Message: {contact.subject or 'No Subject'}"
            message = f"""
New contact form submission:

Name: {contact.name}
Email: {contact.email}
Phone: {contact.phone}
Subject: {contact.subject}

Message:
{contact.message}
            """

            send_mail(
                subject,
                message,
                settings.DEFAULT_FROM_EMAIL,
                ['babloo.kumar70330@gmail.com'],  # 👈 yahan receive karna hai
                fail_silently=False,
            )

            return redirect('/#contact')

    else:
        form = ContactForm()

    return render(request, "index.html", {
        "projects": projects,
        "form": form
    })

# All projects page
def projects_list(request):
    projects = Project.objects.all().order_by("-created_at")
    return render(request, "projects.html", {"projects": projects})


# Project detail page
def project_detail(request, slug):
    project = get_object_or_404(Project, slug=slug)
    return render(request, "project_detail.html", {"project": project})


def about(request):
    return render(request, "about.html")
def contact(request):
     if request.method == "POST":
        form = ContactForm(request.POST)
        if form.is_valid():
            contact = form.save()

            # 📧 Email
            subject = f"New Contact Message: {contact.subject or 'No Subject'}"
            message = f"""
Name: {contact.name}
Email: {contact.email}
Phone: {contact.phone}

Message:
{contact.message}
            """

            send_mail(
                subject,
                message,
                settings.DEFAULT_FROM_EMAIL,
                ['babloo.kumar70330@gmail.com'],
                fail_silently=False,
            )

            return redirect('contact')
     else:
        form = ContactForm()

     return render(request, "contact.html", {"form": form})