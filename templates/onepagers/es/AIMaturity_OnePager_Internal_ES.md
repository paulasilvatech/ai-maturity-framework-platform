# Evaluación de Madurez en IA — Resumen (Interno)

> **Versión Markdown** del documento PDF one-pager correspondiente.

| Atributo | Valor |
|----------|-------|
| **Documento** | AIMaturity_OnePager_Internal_ES.pdf |
| **Tipo** | PDF One-Pager |
| **Audiencia** | Equipos Internos |
| **Idioma** | Español |
| **Versión** | v2.3 |

---

## Resumen del Framework

La Evaluación de Madurez en IA es una metodología estructurada para evaluar la preparación organizacional a través de **3 pilares**, **28 capacidades**, **5 niveles de madurez** y **7 movimientos estratégicos**.

### 3 Pilares

| Pilar | ID | Capacidades | Alcance |
|-------|----|-------------|---------|
| **Productividad del Desarrollador** | P1 | 8 (C1–C8) | Calidad de código, adopción de codificación IA, pruebas, deuda técnica, inner source |
| **Ciclo de Vida DevOps** | P2 | 10 (C1–C10) | CI/CD, GHAS, métricas DORA, monitoreo, SRE, seguridad de cadena de suministro |
| **Plataforma de Aplicaciones** | P3 | 10 (C1–C10) | Plataformas de contenedores, IDP, servicios de IA, gobernanza, sistemas multi-agente |

### 5 Niveles de Madurez

| Nivel | Nombre | Adopción de IA | Características Clave |
|-------|--------|---------------|----------------------|
| **L0** | Tradicional | 0% | Procesos manuales, sin herramientas de IA, equipos aislados |
| **L1** | Asistido por IA | <20% | Pilotando herramientas de IA, automatización básica |
| **L2** | Mejorado por IA | 50%+ | Adopción significativa de IA, automatización integral |
| **L3** | Optimizado por IA | 75%+ | Agentes de IA para tareas complejas, capacidades predictivas |
| **L4** | Agéntico/Autónomo | 90%+ | Sistemas multi-agente, auto-reparación, intervención humana mínima |

---

## 7 Estrategias

| # | Estrategia | Pilares Principales | Resultado Clave |
|---|-----------|-------------------|-----------------|
| **S1** | Migración a Plataforma GitHub | P1, P2 | Implementar GitHub + GHAS |
| **S2** | Integración Foundry + SRE | P2, P3 | Habilitar Agentes de IA |
| **S3** | Modernización de Apps (Tres Horizontes) | P3 | Ingeniería de Plataformas |
| **S4** | Desarrollo de Apps de IA | P3 | Construir Aplicaciones de IA |
| **S5** | Aceleración GHCP | P1 | Expandir licencias Copilot |
| **S6** | Activación Agéntica | P1, P2 | Activar PRU y Agentes de Codificación |
| **S7** | Seguridad y Gobernanza | P2, P3 | Seguridad Código-a-Nube + Gobernanza de IA |

---

## Metodología de Puntuación

### Fórmula

```
Puntuación del Pilar = SUMPRODUCT(puntuaciones_capacidad, pesos_capacidad) / SUM(pesos_capacidad)
```

### Pesos de Capacidades

| Peso | Prioridad | Cantidad | Descripción |
|------|-----------|----------|-------------|
| **3** | Alta | 8 capacidades | Diferenciadores clave — mayor impacto en madurez |
| **2** | Media | 20 capacidades | Capacidades de soporte — importantes para completitud |

### Pesos de Preguntas

| Peso | Clasificación | Uso |
|------|--------------|-----|
| **1.0** | Alto | Preguntas de KPI críticas |
| **0.8** | Medio | Preguntas de prácticas importantes |
| **0.5** | Bajo | Preguntas de detalle de soporte |
| **0.3** | Informativo | Preguntas de contexto y antecedentes |

### Unidades de Puntuación

- **porcentaje** — Tasas de adopción, métricas de cobertura (ej., "¿Qué % de repos usan Copilot?")
- **conteo** — Números absolutos (ej., "¿Cuántos pipelines se ejecutan diariamente?")
- **booleano** — Verificaciones Sí/No de presencia (ej., "¿Está habilitado el escaneo de secretos?")
- **escala** — Evaluación cualitativa en una escala definida (ej., "Califique la madurez de su IDP")

---

## Sesiones de Evaluación

| Sesión | Tema | Duración | Propósito Interno |
|--------|------|----------|------------------|
| **S1** | Descubrimiento Ejecutivo | 2 horas | Cualificar oportunidad, entender contexto estratégico |
| **S2** | Productividad del Desarrollador (P1) | 2 horas | Evaluar 8 capacidades, identificar expansión de Copilot |
| **S3** | Ciclo de Vida DevOps (P2) | 2 horas | Evaluar 10 capacidades, identificar brechas GHAS/Actions |
| **S4** | Plataforma de Aplicaciones (P3) | 2 horas | Evaluar 10 capacidades, identificar oportunidades de plataforma/IA |
| **S5** | Análisis y Puntuación | 2 horas | Puntuación interna, análisis de brechas, preparación de hoja de ruta |
| **S6** | Presentación de Hoja de Ruta | 2 horas | Presentar hallazgos, alinear próximos pasos, asegurar compromiso |

---

## PE Readiness y Dimensionamiento T-Shirt

| Tamaño | Conteo de Desarrolladores | Rango ACR | Alcance Típico |
|--------|--------------------------|-----------|----------------|
| **S** | 100–250 | $50K–$150K | Enfoque en un solo pilar, mejoras específicas |
| **M** | 250–500 | $150K–$500K | Engagement de dos pilares, iniciativas cross-funcionales |
| **L** | 500–1,000 | $500K–$1.5M | Despliegue completo del framework, ingeniería de plataformas |
| **XL** | 1,000+ | $1.5M+ | Transformación a nivel empresarial, multi-región |

### Umbrales de Puntuación para PE Readiness

| Rango de Puntuación | Preparación | Acción Recomendada |
|---------------------|-------------|-------------------|
| **0.0–1.0** | No Listo | Construcción de fundamentos requerida; enfoque en S1, S5 |
| **1.0–2.0** | Emergente | Inversiones específicas en áreas de mayor brecha |
| **2.0–3.0** | Listo | Engagement PE completo con hoja de ruta por fases |
| **3.0–4.0** | Avanzado | Optimización y activación agéntica (S6) |

---

## Integración MCEM

| Etapa MCEM | Fase de Evaluación | Actividades |
|------------|-------------------|-------------|
| **Etapa 1: Qualify** | Pre-Evaluación | Identificación de cuentas, mapeo de stakeholders |
| **Etapa 2: Inspire** | Sesiones S1–S4 | Descubrimiento, recolección de evidencia, puntuación |
| **Etapa 3: Design** | Sesiones S5–S6 | Análisis, hoja de ruta, diseño de solución |
| **Etapa 4: Empower** | Post-Evaluación | Soporte de implementación, expansión |

---

## Métricas Clave y ROI

| Métrica | Objetivo |
|---------|----------|
| **Evaluaciones por GBB/año** | 10–15 |
| **Pipeline promedio por evaluación** | $200K |
| **Objetivo anual de pipeline (10 evaluaciones)** | $2M |
| **Esfuerzo del GBB por evaluación** | ~32 horas (4 días) |
| **ROI** | 50:1 |
| **Tiempo a pipeline** | 4–6 semanas post-evaluación |
