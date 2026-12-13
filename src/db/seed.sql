INSERT INTO authors (name, email, bio, country) VALUES
('Gabriel García Márquez', 'gabriel.marquez@gmail.com', 'Novelista y periodista colombiano, autor de Cien años de soledad', 'Colombia'),
('Isabel Allende', 'isabel.allende@gmail.com', 'Novelista chilena, autora de La casa de los espíritus', 'Chile'),
('Julio Cortázar', 'julio.cortazar@outlook.com', 'Escritor argentino, reconocido por sus cuentos y novelas', 'Argentina'),
('Jorge Luis Borges', 'jorge.luis.borges@gmail.com', 'Escritor argentino, conocido por sus cuentos y ensayos', 'Argentina'),
('Mario Vargas Llosa', 'mario.vargas.llosa@outlook.com', 'Novelista peruano, autor de La ciudad y los perros', 'Perú');

/*
--datos para verbos posts consumo API
('Laura Esquivel', 'laura.esquivel@gmail.com', 'Novelista mexicana, autora de Como agua para chocolate', 'México');
*/

INSERT INTO posts (title, content, author_id, published) VALUES
('Cien años de soledad', 'Cien años de soledad es una novela escrita por Gabriel García Márquez, publicada en 1967. La historia sigue la vida de la familia Buendía a lo largo de varias generaciones en el pueblo ficticio de Macondo.', 1, TRUE),
('La casa de los espíritus', 'La casa de los espíritus es una novela escrita por Isabel Allende, publicada en 1982. La historia sigue la vida de la familia Trueba a lo largo de varias generaciones en Chile.', 2, TRUE),
('Rayuela', 'Rayuela es una novela escrita por Julio Cortázar, publicada en 1963. La historia sigue las aventuras de Horacio Oliveira en París.', 3, TRUE),
('El informe de Brodie', 'El informe de Brodie es una novela escrita por Jorgeluis Borges, publicada en 1939. La historia sigue las aventuras de un joven que descubre un informe sobre su vida.', 4, TRUE),
('La ciudad y los perros', 'La ciudad y los perros es una novela escrita por Mario Vargas Llosa, publicada en 1962. La historia sigue las aventuras de un grupo de estudiantes en el colegio militar de Lima.', 5, TRUE);