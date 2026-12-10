-- Données de test : 20 donneurs FICTIFS (noms et numéros inventés).
-- À supprimer avant une vraie mise en production, avec :
--   delete from public.donneurs where telephone in ('22451201','36412202','46213303','22784404','36905505',
--     '46320606','22617707','36558808','46779909','22340110','36120211','46890312','22560413','36230514',
--     '46410615','22990716','36670817','46150918','22831019','36741120');

insert into public.donneurs (nom, telephone, groupe_sanguin, ville, consentement) values
  ('Mohamed Salem',    '22451201', 'A+',  'Nouakchott', true),
  ('Aïcha Ahmed',      '36412202', 'A+',  'Nouakchott', true),
  ('Sidi Cheikh',      '46213303', 'O+',  'Nouakchott', true),
  ('Mariem Ahmed',     '22784404', 'O-',  'Nouakchott', true),
  ('Ahmed Vall',       '36905505', 'A-',  'Nouakchott', true),
  ('Khadijetou Sidi',  '46320606', 'B+',  'Nouakchott', true),
  ('Cheikh Brahim',    '22617707', 'AB+', 'Nouakchott', true),
  ('Zeinabou Ely',     '36558808', 'O+',  'Nouakchott', true),
  ('Abdallahi Moctar', '46779909', 'B-',  'Nouakchott', true),
  ('Oumou Ba',         '22340110', 'A+',  'Nouadhibou', true),
  ('Mamadou Sy',       '36120211', 'O+',  'Nouadhibou', true),
  ('Aminata Diallo',   '46890312', 'B+',  'Rosso',      true),
  ('Yacoub Ahmed',     '22560413', 'AB-', 'Kiffa',      true),
  ('Lalla Cheikh',     '36230514', 'O+',  'Kaédi',      true),
  ('Brahim Ely',       '46410615', 'A-',  'Zouérate',   true),
  ('Selma Sidi',       '22990716', 'O-',  'Atar',       true),
  ('Hamady Kane',      '36670817', 'B+',  'Sélibaby',   true),
  ('Vatimetou Brahim', '46150918', 'A+',  'Aleg',       true),
  ('Mohamed Lemine',   '22831019', 'O+',  'Néma',       true),
  ('Moussa Diop',      '36741120', 'AB+', 'Tidjikja',   true)
on conflict (telephone) do nothing;
