from django.core.management.base import BaseCommand

from api.models import Certification, Education, Experience, Profile, Skill


class Command(BaseCommand):
    help = "Seed portfolio database with Mohammed Umayr's CV data"

    def handle(self, *args, **options):
        Profile.objects.all().delete()

        profile = Profile.objects.create(
            full_name="Mohammed Umayr",
            title="Computing Graduate | IT & Systems Professional",
            location="London, UK",
            phone="07378 880294",
            email="mumayr12@gmail.com",
            linkedin="https://linkedin.com/in/mohammed-umayr-3a2246247",
            hero_tagline="Building reliable systems, supporting people, and solving problems with clarity.",
            summary=(
                "I am a highly driven Computing graduate with proven experience in IT troubleshooting, "
                "system administration, and customer support. I have held several part-time roles during "
                "my time at university to intentionally enhance my technical skill set and professional "
                "versatility. I possess hands-on expertise in diagnosing hardware issues, administering "
                "Microsoft 365 and CRM platforms, and securely managing sensitive data in compliance with "
                "GDPR. I am a professional, dependable, and adaptable solutions-oriented communicator who "
                "ensures efficient daily office operations while bringing a strong technical aptitude and "
                "work ethic to collaborative teams."
            ),
        )

        skills = [
            ("IT Troubleshooting", "technical"),
            ("System Administration", "technical"),
            ("Microsoft 365", "technical"),
            ("CRM Platforms", "technical"),
            ("GDPR Compliance", "technical"),
            ("Python", "technical"),
            ("Data Analytics", "technical"),
            ("Customer Support", "soft"),
            ("Incident Response", "soft"),
            ("AML / KYC Compliance", "soft"),
            ("Microsoft Excel", "tools"),
            ("POS Systems", "tools"),
        ]
        for i, (name, category) in enumerate(skills):
            Skill.objects.create(profile=profile, name=name, category=category, order=i)

        experiences = [
            {
                "title": "Response Officer",
                "company": "FGH Security",
                "location": "London, UK",
                "start_date": "Oct 2025",
                "end_date": "Present",
                "is_current": True,
                "highlights": [
                    "Deliver dual-function customer support and rapid incident response across high-profile venues, including Wembley Stadium.",
                    "Respond rapidly to on-site alarms and security breaches in high-pressure environments.",
                    "Author accurate incident reports and maintain digital daily occurrence logs for SIA compliance.",
                    "Utilize strong communication and de-escalation techniques to resolve conflicts safely.",
                ],
            },
            {
                "title": "Foreign Exchange Sales Consultant",
                "company": "The Change Group",
                "location": "London, UK",
                "start_date": "Sep 2023",
                "end_date": "Sep 2024",
                "highlights": [
                    "Served as first point of contact for international travellers, advising on travel products and Western Union remittances.",
                    "Processed transactions in strict compliance with AML, KYC, and SLA standards.",
                    "Tracked transactions and analysed trends in Microsoft Excel for regulatory reporting.",
                    "Diagnosed and resolved technical issues on digital transaction platforms during peak hours.",
                ],
            },
            {
                "title": "Store Supervisor",
                "company": "Amorino Gelato Al Naturale",
                "location": "London, UK",
                "start_date": "Mar 2023",
                "end_date": "Sep 2023",
                "highlights": [
                    "Managed daily administrative operations including cash handling, staff rotas, and hygiene compliance.",
                    "Onboarded and trained new staff on POS systems and service protocols.",
                ],
            },
            {
                "title": "Administration & Technical Assistant",
                "company": "Hira Dental Laboratory",
                "location": "Coventry, UK",
                "start_date": "Jan 2020",
                "end_date": "Jan 2023",
                "highlights": [
                    "Managed high-volume communications as primary liaison between laboratory and dental clinics.",
                    "Coordinated procurement and inventory management with vendors.",
                    "Processed client orders and financial administration including invoices and workflow schedules.",
                    "Modernized the company's digital toolkit to align with industry best practices.",
                ],
            },
        ]
        for i, exp in enumerate(experiences):
            Experience.objects.create(profile=profile, order=i, **exp)

        education_data = [
            {
                "degree": "BSc (Hons) Computing",
                "institution": "Birkbeck, University of London",
                "period": "Oct 2022 – May 2025",
                "distinction": "First-Class Honours",
            },
            {
                "degree": "A Levels",
                "institution": "Maths, Physics, Chemistry",
                "period": "",
                "distinction": "",
            },
            {
                "degree": "GCSEs",
                "institution": "Maths, Physics, Chemistry, Biology, English",
                "period": "",
                "distinction": "",
            },
        ]
        for i, edu in enumerate(education_data):
            Education.objects.create(profile=profile, order=i, **edu)

        certifications = [
            ("Data Analyst Internship Programme", "Uptrail", "Nov 2025 – Dec 2025"),
            ("Level 3 Data Analytics", "Certiport / Pearson", "2023"),
            ("SIA Door Supervisor Licence", "", "2025"),
            ("SIA CCTV Licence", "", "2025"),
            ("Microsoft Digital Edge", "", "2023"),
            ("Python Programming", "Udemy", "2023"),
        ]
        for i, (name, issuer, year) in enumerate(certifications):
            Certification.objects.create(
                profile=profile, name=name, issuer=issuer, year=year, order=i
            )

        self.stdout.write(self.style.SUCCESS("Portfolio data seeded successfully."))
