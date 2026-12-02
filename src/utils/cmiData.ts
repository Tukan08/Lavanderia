import { PageType } from '../types';

export type PerspectiveId = 'financiera' | 'clientes' | 'procesos' | 'aprendizaje';

export type SemaforoEstado = 'verde' | 'amarillo' | 'rojo' | 'sinDatos';

export interface CmiKpiItem {
  id: 'val1' | 'val2' | 'val3';
  objetivo: string;
  indicador: string;
  metaTexto: string;
  metaValor: number;
  comparacion: 'lte' | 'gte'; // lte: menor o igual es mejor, gte: mayor o igual es mejor
  defaultValue: number;
  step: number;
  accion: string;
}

export interface PerspectiveConfig {
  id: PerspectiveId;
  page: PageType;
  numero: number;
  nombre: string;
  subtitulo: string;
  colorHex: string;
  bgTint: string;
  textColor: string;
  storagePrefix: string;
  kpis: CmiKpiItem[];
  alertas: {
    verde: string;
    amarillo: string;
    rojo: string;
  };
}

export const CMI_PERSPECTIVES: Record<PerspectiveId, PerspectiveConfig> = {
  financiera: {
    id: 'financiera',
    page: 'cmi-financiera',
    numero: 1,
    nombre: 'Financiera',
    subtitulo: 'IMPACTO ECONÓMICO Y COSTOS DE LAVADO',
    colorHex: '#0070c0',
    bgTint: '#eaf2f8',
    textColor: '#0b4f8a',
    storagePrefix: 'lasDanis_financiera_',
    kpis: [
      {
        id: 'val1',
        objetivo: 'Controlar variación de costos en detergentes, suavizantes, agua y energía.',
        indicador: 'Variación mensual de costos de insumos y servicios (%)',
        metaTexto: '≤ 5.0%',
        metaValor: 5,
        comparacion: 'lte',
        defaultValue: 4.1,
        step: 0.1,
        accion: 'Monitorear proveedores eco',
      },
      {
        id: 'val2',
        objetivo: 'Optimizar el gasto en rutas de recolección y entrega a domicilio.',
        indicador: 'Costo promedio de traslado por pedido ($ MXN)',
        metaTexto: '≤ $35.00',
        metaValor: 35,
        comparacion: 'lte',
        defaultValue: 32,
        step: 1,
        accion: 'Consolidar rutas por colonia',
      },
      {
        id: 'val3',
        objetivo: 'Mantener rentabilidad saludable en lavado por kilo, cobijas y tenis.',
        indicador: 'Margen de utilidad bruta (%)',
        metaTexto: '≥ 35.0%',
        metaValor: 35,
        comparacion: 'gte',
        defaultValue: 38.5,
        step: 0.5,
        accion: 'Mantener estructura de precios',
      },
    ],
    alertas: {
      verde: 'Costos bajo control. Mantener seguimiento a proveedores eco-friendly y rutas de reparto.',
      amarillo: 'Revisar variaciones en insumos biodegradables y consumo energético para proteger el margen.',
      rojo: 'Alerta: analizar sobrecostos en insumos o combustible y aplicar ajustes operativos.',
    },
  },
  clientes: {
    id: 'clientes',
    page: 'cmi-clientes',
    numero: 2,
    nombre: 'Clientes',
    subtitulo: 'PUNTUALIDAD, CAPTACIÓN Y SATISFACCIÓN',
    colorHex: '#00b050',
    bgTint: '#eafaf1',
    textColor: '#1e7e34',
    storagePrefix: 'lasDanis_clientes_',
    kpis: [
      {
        id: 'val1',
        objetivo: 'Garantizar entregas puntuales en 24h y servicio Express el mismo día.',
        indicador: 'Puntualidad de entrega a domicilio (%)',
        metaTexto: '≥ 95.0%',
        metaValor: 95,
        comparacion: 'gte',
        defaultValue: 97,
        step: 1,
        accion: 'Seguimiento por folio en vivo',
      },
      {
        id: 'val2',
        objetivo: 'Aumentar visibilidad y captar nuevos hogares por WhatsApp y web.',
        indicador: 'Nuevas consultas y pedidos digitales al mes',
        metaTexto: '≥ 40 /mes',
        metaValor: 40,
        comparacion: 'gte',
        defaultValue: 46,
        step: 1,
        accion: 'Campaña digital local',
      },
      {
        id: 'val3',
        objetivo: 'Asegurar el cuidado textil sin daños, encogimiento ni extravíos.',
        indicador: 'Quejas por prendas dañadas o retrasos al mes',
        metaTexto: '≤ 1 /mes',
        metaValor: 1,
        comparacion: 'lte',
        defaultValue: 1,
        step: 1,
        accion: 'Revisión de inventario inicial',
      },
    ],
    alertas: {
      verde: 'Servicio y captación en excelente nivel. Mantener puntualidad y atención cercana.',
      amarillo: 'Dar seguimiento a franjas horarias de reparto y consultas por WhatsApp.',
      rojo: 'Alerta: priorizar entregas demoradas y atención inmediata a inconformidades.',
    },
  },
  procesos: {
    id: 'procesos',
    page: 'cmi-procesos',
    numero: 3,
    nombre: 'Procesos Internos',
    subtitulo: 'EFICIENCIA DE LAVADO, CALIDAD Y EQUIPOS',
    colorHex: '#d49b00',
    bgTint: '#fef9e7',
    textColor: '#9c7100',
    storagePrefix: 'lasDanis_procesos_',
    kpis: [
      {
        id: 'val1',
        objetivo: 'Reducir reprocesos por manchas persistentes o planchado deficiente.',
        indicador: 'Porcentaje de prendas con reproceso (%)',
        metaTexto: '≤ 2.0%',
        metaValor: 2,
        comparacion: 'lte',
        defaultValue: 1.5,
        step: 0.1,
        accion: 'Control de desmanchado previo',
      },
      {
        id: 'val2',
        objetivo: 'Estandarizar la separación por fibra, color y temperatura de lavado.',
        indicador: 'Cumplimiento de protocolo de clasificación (%)',
        metaTexto: '≥ 99.0%',
        metaValor: 99,
        comparacion: 'gte',
        defaultValue: 99.5,
        step: 0.5,
        accion: 'Checklist por tanda única',
      },
      {
        id: 'val3',
        objetivo: 'Asegurar la continuidad operativa de lavadoras, secadoras y planchas.',
        indicador: 'Disponibilidad de equipos de planta (%)',
        metaTexto: '≥ 95.0%',
        metaValor: 95,
        comparacion: 'gte',
        defaultValue: 96,
        step: 1,
        accion: 'Mantenimiento preventivo semanal',
      },
    ],
    alertas: {
      verde: 'Procesos estables. Mantener lavado por tanda única y mantenimiento preventivo.',
      amarillo: 'Reforzar inspección de desmanchado y revisar tiempos de secado y planchado.',
      rojo: 'Alerta: investigar fallas de equipo o reprocesos y corregir protocolo de lavado.',
    },
  },
  aprendizaje: {
    id: 'aprendizaje',
    page: 'cmi-aprendizaje',
    numero: 4,
    nombre: 'Aprendizaje y Crecimiento',
    subtitulo: 'CAPITAL HUMANO, CAPACITACIÓN Y SEGURIDAD',
    colorHex: '#7030a0',
    bgTint: '#f4ecf7',
    textColor: '#5b2c6f',
    storagePrefix: 'lasDanis_aprendizaje_',
    kpis: [
      {
        id: 'val1',
        objetivo: 'Mantener estabilidad del equipo de trabajo y clima laboral positivo.',
        indicador: 'Rotación mensual de personal (bajas/mes)',
        metaTexto: '≤ 1 /mes',
        metaValor: 1,
        comparacion: 'lte',
        defaultValue: 0,
        step: 1,
        accion: 'Programa de inducción y bienestar',
      },
      {
        id: 'val2',
        objetivo: 'Capacitar al personal en manejo de telas delicadas y químicos eco.',
        indicador: 'Cumplimiento del plan de capacitación (%)',
        metaTexto: '≥ 100%',
        metaValor: 100,
        comparacion: 'gte',
        defaultValue: 100,
        step: 5,
        accion: 'Talleres de cuidado textil',
      },
      {
        id: 'val3',
        objetivo: 'Fomentar cultura de orden (5S), higiene y prevención de accidentes.',
        indicador: 'Revisiones de seguridad e higiene al mes',
        metaTexto: '≥ 4 /mes',
        metaValor: 4,
        comparacion: 'gte',
        defaultValue: 4,
        step: 1,
        accion: 'Bitácora semanal 5S',
      },
    ],
    alertas: {
      verde: 'Equipo capacitado y comprometido. Mantener formación continua y cultura 5S.',
      amarillo: 'Reforzar capacitación en fibras delicadas y seguimiento a revisiones semanales.',
      rojo: 'Alerta: priorizar retención del personal y completar capacitaciones pendientes.',
    },
  },
};

export function readKpiValues(config: PerspectiveConfig): Record<'val1' | 'val2' | 'val3', number> {
  const result = {
    val1: config.kpis[0].defaultValue,
    val2: config.kpis[1].defaultValue,
    val3: config.kpis[2].defaultValue,
  };
  (['val1', 'val2', 'val3'] as const).forEach((key, idx) => {
    try {
      const saved = localStorage.getItem(config.storagePrefix + key);
      if (saved !== null && saved.trim() !== '') {
        const num = Number(saved);
        if (Number.isFinite(num) && num >= 0) {
          result[key] = num;
        }
      } else {
        // Initialize with default so CMI shows active data on first visit
        result[key] = config.kpis[idx].defaultValue;
      }
    } catch {
      // ignore storage errors
    }
  });
  return result;
}

export function saveKpiValue(config: PerspectiveConfig, key: 'val1' | 'val2' | 'val3', value: number) {
  try {
    localStorage.setItem(config.storagePrefix + key, String(value));
  } catch {
    // ignore storage errors
  }
}

export function evaluateSingleKpi(kpi: CmiKpiItem, value: number): {
  cumplimiento: number;
  estado: SemaforoEstado;
  etiqueta: string;
} {
  if (!Number.isFinite(value) || value < 0) {
    return { cumplimiento: 0, estado: 'sinDatos', etiqueta: 'Sin datos' };
  }

  let cumplimiento = 100;
  if (kpi.comparacion === 'lte') {
    if (value <= kpi.metaValor) {
      cumplimiento = 100;
    } else if (kpi.metaValor === 0) {
      cumplimiento = Math.max(0, 100 - value * 25);
    } else {
      cumplimiento = (kpi.metaValor / value) * 100;
    }
  } else {
    if (value >= kpi.metaValor) {
      cumplimiento = 100;
    } else if (kpi.metaValor === 0) {
      cumplimiento = 100;
    } else {
      cumplimiento = (value / kpi.metaValor) * 100;
    }
  }

  const clamped = Math.min(Math.max(cumplimiento, 0), 100);
  if (clamped >= 100) return { cumplimiento: clamped, estado: 'verde', etiqueta: 'Verde' };
  if (clamped >= 85) return { cumplimiento: clamped, estado: 'amarillo', etiqueta: 'Amarillo' };
  return { cumplimiento: clamped, estado: 'rojo', etiqueta: 'Rojo' };
}

export function evaluatePerspective(config: PerspectiveConfig): {
  promedio: number;
  estado: SemaforoEstado;
  etiqueta: string;
  desempenoTexto: string;
  alerta: string;
} {
  const vals = readKpiValues(config);
  const evals = config.kpis.map((kpi) => evaluateSingleKpi(kpi, vals[kpi.id]));
  const promedio = evals.reduce((sum, item) => sum + item.cumplimiento, 0) / evals.length;

  if (promedio >= 100) {
    return {
      promedio,
      estado: 'verde',
      etiqueta: 'Verde',
      desempenoTexto: 'Desempeño Óptimo',
      alerta: config.alertas.verde,
    };
  }
  if (promedio >= 85) {
    return {
      promedio,
      estado: 'amarillo',
      etiqueta: 'Amarillo',
      desempenoTexto: 'Desempeño Satisfactorio',
      alerta: config.alertas.amarillo,
    };
  }
  return {
    promedio,
    estado: 'rojo',
    etiqueta: 'Rojo',
    desempenoTexto: 'Requiere Mejora',
    alerta: config.alertas.rojo,
  };
}
