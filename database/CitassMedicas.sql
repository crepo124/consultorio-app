create database citas_medicas;
use citas_medicas;
create table pacientes(
	id INT NOT NULL PRIMARY KEY AUTO_INCREMENT,
	nombre varchar(45) not null,
    email varchar(45),
    curp varchar(20) not null,
    telefono varchar(15) not null
);
INSERT INTO pacientes (nombre, email, curp, telefono)
VALUES ('Sebastien','vdjuniorr2006@gmail.com','DALV060112HGTVNCA7','4622519525');
select*from pacientes;
create table doctores(
	id INT NOT NULL PRIMARY KEY AUTO_INCREMENT,
	nombre varchar(45) not null,
    especialidad varchar(20) not null,
    email varchar(45),
    telefono varchar(15)
);
select*from doctores;
create table citas(
	id INT NOT NULL PRIMARY KEY AUTO_INCREMENT,
    paciente_id INT NOT NULL,
    doctor_id INT NOT NULL,
    fecha date,
	FOREIGN KEY (paciente_id) REFERENCES pacientes(id),
	FOREIGN KEY (doctor_id) REFERENCES doctores(id)
);
select*from citas;