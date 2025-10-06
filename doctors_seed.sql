-- Καθαρίζουμε πρώτα τον πίνακα και μηδενίζουμε τα IDs
TRUNCATE TABLE doctor RESTART IDENTITY CASCADE;

-- Εισαγωγή γιατρών
INSERT INTO doctor (name, specialty, location, image, fees, degree, experience, about) VALUES
('Dr. Richard Roe', 'Neurologist', 'Athens', '/doctors/doc1.png', '50$', 'MBBS', '10 years',
 'Dr. Roe is a neurologist with 10 years of experience, specializing in brain and nervous system disorders.'),

('Dr. Jane Smith', 'Dermatologist', 'Thessaloniki', '/doctors/doc2.png', '60$', 'MBBS', '8 years',
 'Dr. Smith is an expert in treating skin conditions and cosmetic dermatology.'),

('Dr. Emily Johnson', 'Pediatrician', 'Patras', '/doctors/doc3.png', '55$', 'MBBS', '5 years',
 'Dr. Johnson specializes in pediatric care and is dedicated to children’s health.'),

('Dr. Michael Brown', 'Dermatologist', 'Heraklion', '/doctors/doc4.png', '65$', 'MBBS', '12 years',
 'Dr. Brown has extensive experience in dermatology and advanced treatments.'),

('Dr. Sarah Davis', 'Neurologist', 'Larissa', '/doctors/doc5.png', '70$', 'MBBS', '15 years',
 'Dr. Davis is known for her research in neurological disorders and patient care.'),

('Dr. John Doe', 'Gastroenterologist', 'Athens', '/doctors/doc6.png', '80$', 'MBBS', '20 years',
 'Dr. Doe is a leading expert in gastroenterology with two decades of experience.'),

('Dr. Alice Williams', 'Gastroenterologist', 'Thessaloniki', '/doctors/doc7.png', '75$', 'MBBS', '18 years',
 'Dr. Williams focuses on digestive health and advanced endoscopic procedures.'),

('Dr. Robert Wilson', 'General Physician', 'Patras', '/doctors/doc8.png', '55$', 'MBBS', '10 years',
 'Dr. Wilson is committed to providing high-quality care as a general physician.'),

('Dr. Linda Martinez', 'General Physician', 'Heraklion', '/doctors/doc9.png', '60$', 'MBBS', '12 years',
 'Dr. Martinez emphasizes preventive medicine and patient wellness.'),

('Dr. James Anderson', 'Pediatrician', 'Larissa', '/doctors/doc10.png', '50$', 'MBBS', '8 years',
 'Dr. Anderson is dedicated to improving the health and development of children.'),

('Dr. Maria Papadopoulou', 'Gynecologist', 'Athens', '/doctors/doc11.png', '85$', 'MBBS', '14 years',
 'Dr. Papadopoulou provides compassionate gynecological and obstetric care.'),

('Dr. Dimitris Ioannou', 'Gynecologist', 'Thessaloniki', '/doctors/doc12.png', '70$', 'MBBS', '16 years',
 'Dr. Ioannou is known for his expertise in gynecology and women’s health.'),

('Dr. Eleni Georgiou', 'Gynecologist', 'Patras', '/doctors/doc13.png', '75$', 'MBBS', '18 years',
 'Dr. Georgiou is dedicated to providing comprehensive care for women.'),

('Dr. Kostas Nikolaou', 'Dermatologist', 'Heraklion', '/doctors/doc14.png', '80$', 'MBBS', '20 years',
 'Dr. Nikolaou specializes in advanced dermatological treatments and research.'),

('Dr. Vasilis Karalis', 'Neurologist', 'Larissa', '/doctors/doc15.png', '85$', 'MBBS', '22 years',
 'Dr. Karalis is a leading expert in neurology with a focus on patient-centered care.');
-- Μπορείτε να προσθέσετε περισσότερες εγγραφές ανάλογα με τις ανάγκες σας