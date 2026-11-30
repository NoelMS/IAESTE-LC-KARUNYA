INSERT INTO members (email, name, register_number, role, division) VALUES
  ('super@karunya.edu.in', 'E2E Super', 'URK00SUPER', 'super', 'Computer Science and Engineering'),
  ('admin@karunya.edu.in', 'E2E Admin', 'URK00ADMIN', 'admin', 'Computer Science and Engineering'),
  ('member@karunya.edu.in', 'Roshan Immanuel E', 'URK24CS1268', 'member', 'Artificial Intelligence and Machine Learning'),
  ('outgoing@karunya.edu.in', 'E2E Outgoing', 'URK00OUT', 'outgoing', ''),
  ('cma@karunya.edu.in', 'E2E CMA', 'URK00CMA', 'cma', ''),
  ('incoming@karunya.edu.in', 'E2E Incoming', 'URK00IN', 'incoming', ''),
  ('faculty@karunya.edu.in', 'E2E Faculty', 'URK00FAC', 'faculty', 'Computer Science and Engineering'),
  ('hr@karunya.edu.in', 'E2E HR', 'URK00HR', 'hr', ''),
  ('president@karunya.edu.in', 'E2E President', 'URK00PRE', 'president', ''),
  ('pr@karunya.edu.in', 'E2E PR', 'URK00PR', 'pr', ''),
  ('finance@karunya.edu.in', 'E2E Finance', 'URK00FIN', 'finance', '')
ON CONFLICT(email) DO UPDATE SET
  name = excluded.name,
  register_number = excluded.register_number,
  role = excluded.role,
  division = excluded.division;
