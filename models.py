from django.db import models

class Donor(models.Model):
    donor_id = models.CharField(max_length=20)
    donor_name = models.CharField(max_length=100)

    
    gender = models.CharField(max_length=10, null=True, blank=True)

    blood_group = models.CharField(max_length=10)

    weight = models.FloatField(null=True, blank=True)
    last_donation_date = models.DateField(null=True, blank=True)

    phone = models.CharField(max_length=15)

    email = models.EmailField(null=True, blank=True)

    address = models.TextField()

    def __str__(self):
        return self.donor_name