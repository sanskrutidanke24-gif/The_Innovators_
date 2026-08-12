from django.shortcuts import render, redirect
from .models import Donor

def donor_home(request):

    search = request.GET.get('search')

    if search:
        donors = Donor.objects.filter(donor_name__icontains=search)
    else:
        donors = Donor.objects.all()

    if request.method == "POST":

        donor_id = request.POST['donor_id']
        donor_name = request.POST['donor_name']
        gender = request.POST['gender']
        blood_group = request.POST['blood_group']
        weight = request.POST['weight']
        last_donation_date = request.POST['last_donation_date']
        phone = request.POST['phone']
        email = request.POST['email']
        address = request.POST['address']

        Donor.objects.create(
            donor_id=donor_id,
            donor_name=donor_name,
            gender=gender,
            blood_group=blood_group,
            weight=weight,
            last_donation_date=last_donation_date,
            phone=phone,
            email=email,
            address=address
        )

        return redirect('/')

    return render(request, 'blooddonar/donar.html', {'donors': donors})


def delete_donor(request, id):
    donor = Donor.objects.get(id=id)
    donor.delete()
    return redirect('/')


def update_donor(request, id):

    donor = Donor.objects.get(id=id)

    if request.method == "POST":

        donor.donor_id = request.POST['donor_id']
        donor.donor_name = request.POST['donor_name']
        donor.gender = request.POST['gender']
        donor.blood_group = request.POST['blood_group']
        donor.weight = request.POST['weight']
        donor.last_donation_date = request.POST['last_donation_date']
        donor.phone = request.POST['phone']
        donor.email = request.POST['email']
        donor.address = request.POST['address']

        donor.save()
        return redirect('/')

    return render(request, 'blooddonar/edit_donar.html', {'donor': donor})


def user_home(request):

    search = request.GET.get('search')

    if search:
        donors = Donor.objects.filter(
            donor_name__icontains=search
        )
    else:
        donors = Donor.objects.all()

    return render(request, 'blooddonar/user.html', {'donors': donors})


def profile(request):
    return render(request, 'blooddonar/profile.html')