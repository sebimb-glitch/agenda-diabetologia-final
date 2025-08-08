import React, { useState } from "react";
import { Calendar, momentLocalizer } from "react-big-calendar";
import moment from "moment";
import "moment/locale/es";
import "react-big-calendar/lib/css/react-big-calendar.css";

moment.locale("es");
const localizer = momentLocalizer(moment);

const eventosIniciales = [];

export default function AgendaConsultorio() {
  const [eventos, setEventos] = useState(eventosIniciales);

  const agregarEvento = (slotInfo) => {
    const nombre = prompt("Nombre del paciente:");
    const ci = prompt("Cédula de identidad:");
    const telefono = prompt("Teléfono:");

    if (nombre && ci && telefono) {
      const nuevoEvento = {
        title: `${nombre} | CI: ${ci} | Tel: ${telefono}`,
        start: slotInfo.start,
        end: slotInfo.end,
        allDay: false,
      };
      setEventos([...eventos, nuevoEvento]);
    }
  };

  const esDiaHabilitado = (date) => {
    const dia = moment(date).day();
    const semanaDelMes = Math.ceil(moment(date).date() / 7);

    if (dia === 2) return false; // Martes
    if (dia === 5 && semanaDelMes === 4) return false; // 4º viernes

    return true;
  };

  const diaColor = (date) => {
    const dia = moment(date).day();
    const semanaDelMes = Math.ceil(moment(date).date() / 7);

    if (dia === 1) return "#c8e6c9"; // Lunes verde
    if (dia === 3) return "#fff9c4"; // Miércoles amarillo
    if (dia === 4) return "#bbdefb"; // Jueves azul
    if (dia === 5) {
      if (semanaDelMes === 1) return "#ffe0b2"; // 1er viernes naranja
      if (semanaDelMes === 2 || semanaDelMes === 3) return "#bbdefb"; // 2º y 3º viernes azul
      if (semanaDelMes === 4) return "#ffcdd2"; // 4º viernes rojo
    }
    return "white";
  };

  return (
    <div style={{ height: "100vh", padding: "10px" }}>
      <h2>Agenda Consultorio de Diabetología</h2>
      <Calendar
        localizer={localizer}
        events={eventos}
        startAccessor="start"
        endAccessor="end"
        selectable
        onSelectSlot={(slotInfo) => {
          if (esDiaHabilitado(slotInfo.start)) {
            agregarEvento(slotInfo);
          } else {
            alert("Este día está bloqueado para agendar.");
          }
        }}
        dayPropGetter={(date) => ({
          style: { backgroundColor: diaColor(date) },
        })}
        style={{ height: "90%" }}
      />
    </div>
  );
}