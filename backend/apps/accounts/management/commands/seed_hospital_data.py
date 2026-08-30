from datetime import date, time, timedelta
from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from django.db import transaction

from apps.doctors.models import Department, Doctor
from apps.patients.models import Patient, MedicalHistory
from apps.appointments.models import Appointment, Prescription
from apps.pharmacy.models import Medicine, MedicineOrder
from apps.laboratory.models import LabTest, LabReport
from apps.billing.models import Invoice, Payment
from apps.reception.models import VisitorLog

User = get_user_model()


class Command(BaseCommand):
    help = 'Seeds complete realistic hospital data for demo, testing, and development.'

    @transaction.atomic
    def handle(self, *args, **options):
        self.stdout.write(self.style.NOTICE('Beginning hospital database seeding...'))

        # 1. User accounts for each role
        users_data = [
            ('admin', 'admin123', 'admin', 'System', 'Administrator', 'admin@hospital.com', '+91 98765 43210', 'Block A, Hospital Admin Office'),
            ('dr_kumar', 'doctor123', 'doctor', 'Kumar', 'Sankaran', 'kumar.doctor@hospital.com', '+91 98765 43211', 'Staff Quarters, Room 101'),
            ('dr_meena', 'doctor123', 'doctor', 'Meena', 'Ramaswamy', 'meena.doctor@hospital.com', '+91 98765 43212', 'Staff Quarters, Room 102'),
            ('dr_ravi', 'doctor123', 'doctor', 'Ravi', 'Shankar', 'ravi.doctor@hospital.com', '+91 98765 43213', 'Staff Quarters, Room 103'),
            ('mano', 'mano123', 'patient', 'Mano', 'Kadar', 'mano@hospital.com', '+91 98765 43220', 'Flat 402, Green Park Avenue, Chennai'),
            ('priya', 'patient123', 'patient', 'Priya', 'Sundar', 'priya@hospital.com', '+91 98765 43221', '12 Lake View Road, Chennai'),
            ('rahul', 'patient123', 'patient', 'Rahul', 'Verma', 'rahul@hospital.com', '+91 98765 43222', '45 North Street, Chennai'),
            ('reception_staff', 'reception123', 'receptionist', 'Anitha', 'Kannan', 'reception@hospital.com', '+91 98765 43230', 'Reception Desk 1'),
            ('pharmacy_staff', 'pharmacy123', 'pharmacist', 'Suresh', 'Babu', 'pharmacy@hospital.com', '+91 98765 43240', 'Central Pharmacy Counter'),
            ('lab_tech', 'labtech123', 'lab_technician', 'Divya', 'Natarajan', 'lab@hospital.com', '+91 98765 43250', 'Clinical Diagnostics Wing'),
            ('billing_staff', 'billing123', 'billing_staff', 'Karthik', 'Velu', 'billing@hospital.com', '+91 98765 43260', 'Billing Counter 2'),
        ]

        created_users = {}
        for uname, pwd, role, fname, lname, email, phone, addr in users_data:
            u, created = User.objects.get_or_create(
                username=uname,
                defaults={
                    'email': email,
                    'role': role,
                    'first_name': fname,
                    'last_name': lname,
                    'phone_number': phone,
                    'address': addr,
                    'is_staff': (role == 'admin'),
                    'is_superuser': (role == 'admin' and uname == 'admin'),
                }
            )
            u.set_password(pwd)
            u.role = role
            u.first_name = fname
            u.last_name = lname
            u.phone_number = phone
            u.address = addr
            u.is_staff = (role == 'admin')
            u.save()
            created_users[uname] = u

        self.stdout.write(self.style.SUCCESS(f'Created/updated {len(created_users)} users across all roles.'))

        # 2. Departments
        departments_data = [
            ('General Medicine', 'General diagnosis, preventive health checkups, and acute illnesses.'),
            ('Cardiology', 'Comprehensive cardiovascular diagnostics, ECG, echocardiograms, and heart care.'),
            ('Neurology', 'Neurological disorder consultations, migraine treatment, and nerve assessments.'),
            ('Orthopedics', 'Bone, joint, spine care, fracture treatment, and physical rehabilitation.'),
            ('Pediatrics', 'Comprehensive infant, child, and adolescent healthcare.'),
            ('Dermatology', 'Skin conditions, allergy assessments, and aesthetic medical care.'),
        ]

        dept_objs = {}
        for dname, ddesc in departments_data:
            d, _ = Department.objects.get_or_create(name=dname, defaults={'description': ddesc})
            dept_objs[dname] = d

        # 3. Doctors profiles
        doctor_configs = [
            ('dr_kumar', 'Cardiology', 'Senior Cardiologist', 'MBBS, MD, DM (Cardiology)', 'DOC-CARD-001', 14, 800, 'Mon,Wed,Fri', time(9, 0), time(14, 0)),
            ('dr_meena', 'Neurology', 'Consultant Neurologist', 'MBBS, MD, DM (Neurology)', 'DOC-NEUR-002', 10, 750, 'Tue,Thu,Sat', time(10, 0), time(15, 0)),
            ('dr_ravi', 'Orthopedics', 'Orthopedic Surgeon', 'MBBS, MS (Ortho), DNB', 'DOC-ORTH-003', 12, 700, 'Mon,Tue,Wed,Thu,Fri', time(9, 30), time(16, 0)),
        ]

        doctor_objs = {}
        for uname, dept_name, spec, qual, lic, exp, fee, days, tstart, tend in doctor_configs:
            u = created_users[uname]
            doc, _ = Doctor.objects.get_or_create(
                user=u,
                defaults={
                    'department': dept_objs[dept_name],
                    'specialization': spec,
                    'qualification': qual,
                    'license_number': lic,
                    'years_of_experience': exp,
                    'consultation_fee': fee,
                    'available_days': days,
                    'available_time_start': tstart,
                    'available_time_end': tend,
                    'is_available': True,
                }
            )
            doc.department = dept_objs[dept_name]
            doc.specialization = spec
            doc.qualification = qual
            doc.license_number = lic
            doc.consultation_fee = fee
            doc.is_available = True
            doc.save()
            doctor_objs[uname] = doc

        # 4. Patients profiles
        patient_configs = [
            ('mano', 'O+', 'Kadar Basha (Father)', '+91 98765 00001', 'Penicillin', 'Mild Hypertension', 174, 72),
            ('priya', 'A+', 'Sundar (Husband)', '+91 98765 00002', 'Dust & Pollen', 'None', 162, 58),
            ('rahul', 'B+', 'Verma (Father)', '+91 98765 00003', 'None', 'Asthma', 178, 80),
        ]

        patient_objs = {}
        for uname, bg, ec_name, ec_num, allergies, chronic, h, w in patient_configs:
            u = created_users[uname]
            p, _ = Patient.objects.get_or_create(
                user=u,
                defaults={
                    'blood_group': bg,
                    'emergency_contact_name': ec_name,
                    'emergency_contact_number': ec_num,
                    'allergies': allergies,
                    'chronic_conditions': chronic,
                    'height_cm': h,
                    'weight_kg': w,
                }
            )
            p.blood_group = bg
            p.emergency_contact_name = ec_name
            p.emergency_contact_number = ec_num
            p.allergies = allergies
            p.chronic_conditions = chronic
            p.height_cm = h
            p.weight_kg = w
            p.save()
            patient_objs[uname] = p

        # 5. Medicines & Inventory
        medicines_data = [
            ('Paracetamol 650mg', 'GSK Pharma', 'Tablet', 25.00, 150, 20, date(2027, 12, 31)),
            ('Amoxicillin 500mg', 'Cipla Ltd', 'Capsule', 85.00, 80, 15, date(2027, 8, 30)),
            ('Azithromycin 500mg', 'Sun Pharma', 'Tablet', 120.00, 45, 10, date(2027, 11, 15)),
            ('Cetirizine 10mg', 'Dr Reddys', 'Tablet', 35.00, 200, 25, date(2028, 5, 20)),
            ('Pantoprazole 40mg', 'Alkem Labs', 'Tablet', 95.00, 60, 15, date(2027, 9, 30)),
            ('Cough Syrup DX 100ml', 'Abbott', 'Syrup', 110.00, 8, 15, date(2026, 12, 31)), # Low stock
            ('Insulin Regular 100IU', 'Novo Nordisk', 'Injection', 450.00, 6, 10, date(2026, 10, 15)), # Low stock
            ('Vitamin D3 60k IU', 'Cadila', 'Capsule', 140.00, 90, 15, date(2028, 1, 1)),
        ]

        med_objs = []
        for mname, mfr, cat, price, stock, reorder, exp in medicines_data:
            m, _ = Medicine.objects.get_or_create(
                name=mname,
                defaults={
                    'manufacturer': mfr,
                    'category': cat,
                    'unit_price': price,
                    'stock_quantity': stock,
                    'reorder_level': reorder,
                    'expiry_date': exp,
                }
            )
            m.stock_quantity = stock
            m.unit_price = price
            m.save()
            med_objs.append(m)

        # 6. Lab Tests Catalog
        lab_tests_data = [
            ('Complete Blood Count (CBC)', 'Measures red & white blood cells, platelets, and hemoglobin.', 350.00),
            ('Lipid Profile', 'Assesses total cholesterol, HDL, LDL, and triglycerides.', 650.00),
            ('Liver Function Test (LFT)', 'Evaluates bilirubin, SGOT, SGPT, and alkaline phosphatase.', 750.00),
            ('Renal Function Test (KFT)', 'Evaluates blood urea, BUN, and serum creatinine.', 550.00),
            ('Thyroid Profile (T3, T4, TSH)', 'Comprehensive thyroid gland hormonal screen.', 600.00),
            ('Chest X-Ray (PA View)', 'Standard radiographic imaging of chest cavity and lungs.', 450.00),
            ('Electrocardiogram (ECG)', '12-lead electrical activity recording of the heart.', 400.00),
        ]

        test_objs = {}
        for tname, tdesc, tprice in lab_tests_data:
            t, _ = LabTest.objects.get_or_create(
                name=tname,
                defaults={'description': tdesc, 'price': tprice}
            )
            test_objs[tname] = t

        # 7. Appointments & Prescriptions
        today = date.today()
        appts_data = [
            ('mano', 'dr_kumar', today, time(10, 0), 'Chest discomfort and mild shortness of breath during exertion.', Appointment.Status.CONFIRMED),
            ('priya', 'dr_meena', today, time(11, 30), 'Recurring throbbing headaches on the right side for 3 weeks.', Appointment.Status.PENDING),
            ('rahul', 'dr_ravi', today, time(14, 0), 'Right knee joint pain after sports activity.', Appointment.Status.CONFIRMED),
            ('mano', 'dr_ravi', today - timedelta(days=5), time(9, 30), 'Follow-up for lumbar lower back stiffness.', Appointment.Status.COMPLETED),
            ('priya', 'dr_kumar', today - timedelta(days=10), time(10, 30), 'Annual routine cardiovascular wellness checkup.', Appointment.Status.COMPLETED),
        ]

        for pname, dname, adate, atime, rsn, stat in appts_data:
            pat = patient_objs[pname]
            doc = doctor_objs[dname]
            appt, _ = Appointment.objects.get_or_create(
                patient=pat,
                doctor=doc,
                appointment_date=adate,
                appointment_time=atime,
                defaults={
                    'reason': rsn,
                    'status': stat,
                    'created_by': pat.user,
                }
            )
            appt.status = stat
            appt.save()

            if stat == Appointment.Status.COMPLETED:
                rx, _ = Prescription.objects.get_or_create(
                    appointment=appt,
                    defaults={
                        'diagnosis': 'Clinical evaluation complete; vitals stable.',
                        'medicines': 'Paracetamol 650mg — 1 tab SOS\nPantoprazole 40mg — 1 tab OD before breakfast for 5 days',
                        'notes': 'Maintain light walking, drink 3 liters of water daily, review in 2 weeks if symptoms recur.',
                    }
                )

        # 8. Lab Reports
        lab_reports_data = [
            ('mano', 'dr_kumar', 'Electrocardiogram (ECG)', LabReport.Status.COMPLETED, 'Normal Sinus Rhythm. Heart rate 74 bpm. No ST elevation or acute ischemic changes.', today - timedelta(days=1)),
            ('mano', 'dr_kumar', 'Lipid Profile', LabReport.Status.COMPLETED, 'Total Cholesterol: 188 mg/dL, HDL: 48 mg/dL, LDL: 112 mg/dL, Triglycerides: 140 mg/dL (Desirable range).', today - timedelta(days=2)),
            ('priya', 'dr_meena', 'Complete Blood Count (CBC)', LabReport.Status.IN_PROGRESS, 'Sample processing in progress.', today),
            ('rahul', 'dr_ravi', 'Chest X-Ray (PA View)', LabReport.Status.REQUESTED, 'Scheduled for afternoon imaging session.', today),
        ]

        for pname, dname, tname, stat, res_text, req_dt in lab_reports_data:
            pat = patient_objs[pname]
            doc = doctor_objs[dname]
            test = test_objs[tname]
            LabReport.objects.get_or_create(
                patient=pat,
                doctor=doc,
                test=test,
                defaults={
                    'status': stat,
                    'result': res_text,
                    'technician': created_users['lab_tech'],
                    'requested_at': req_dt,
                    'completed_at': req_dt if stat == LabReport.Status.COMPLETED else None,
                }
            )

        # 9. Invoices & Payments
        invoices_data = [
            ('mano', 1250.00, Invoice.Status.PAID, 'Cardiology consultation (₹800) + ECG (₹400) + Pharmacy registration fee (₹50)', Payment.Method.UPI),
            ('priya', 1100.00, Invoice.Status.PAID, 'Neurology consultation (₹750) + CBC test (₹350)', Payment.Method.CARD),
            ('rahul', 700.00, Invoice.Status.UNPAID, 'Orthopedic consultation fee (₹700)', Payment.Method.CASH),
        ]

        for pname, amt, stat, desc, pmethod in invoices_data:
            pat = patient_objs[pname]
            inv, _ = Invoice.objects.get_or_create(
                patient=pat,
                description=desc,
                defaults={
                    'amount': amt,
                    'tax': 0,
                    'total_amount': amt,
                    'status': stat,
                    'created_by': created_users['billing_staff'],
                }
            )
            inv.status = stat
            inv.save()

            if stat == Invoice.Status.PAID and not inv.payments.exists():
                Payment.objects.create(
                    invoice=inv,
                    amount_paid=amt,
                    method=pmethod,
                    gateway_transaction_id=f"TXN-{inv.id:04d}-SIMULATED",
                )

        # 10. Reception Visitor Logs
        VisitorLog.objects.get_or_create(
            patient=patient_objs['mano'],
            purpose='Consultation with Dr. Kumar (Cardiology)',
            defaults={'checked_in_by': created_users['reception_staff']}
        )
        VisitorLog.objects.get_or_create(
            patient=patient_objs['priya'],
            purpose='Neurology Consultation & Diagnostic Blood Test',
            defaults={'checked_in_by': created_users['reception_staff']}
        )

        self.stdout.write(self.style.SUCCESS('Successfully seeded all hospital modules with connected real data!'))
