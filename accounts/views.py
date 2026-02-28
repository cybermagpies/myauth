from django.contrib import messages
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.models import User
from django.shortcuts import redirect, render

def auth_page(request):
    return render(request, "accounts/auth.html")

def login_view(request):
    if request.method != "POST":
        return redirect("auth_page")

    username = request.POST.get("username", "").strip()
    password = request.POST.get("password", "")

    user = authenticate(request, username=username, password=password)
    if user is None:
        messages.error(request, "Invalid username or password.")
        return redirect("auth_page")

    login(request, user)
    messages.success(request, f"Welcome back, {user.username}!")
    return redirect("auth_page")

def register_view(request):
    if request.method != "POST":
        return redirect("auth_page")

    username = request.POST.get("username", "").strip()
    p1 = request.POST.get("password1", "")
    p2 = request.POST.get("password2", "")

    if not username or not p1 or not p2:
        messages.error(request, "Please fill in all fields.")
        return redirect("auth_page")

    if p1 != p2:
        messages.error(request, "Passwords do not match.")
        return redirect("auth_page")

    if User.objects.filter(username=username).exists():
        messages.error(request, "That username is already taken.")
        return redirect("auth_page")

    User.objects.create_user(username=username, password=p1)
    messages.success(request, "Account created! You can now log in.")
    return redirect("auth_page")

def logout_view(request):
    logout(request)
    messages.info(request, "You’ve been logged out.")
    return redirect("auth_page")
