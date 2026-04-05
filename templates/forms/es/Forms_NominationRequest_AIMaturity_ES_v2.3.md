---
title: "AI Maturity Assessment — Formulario de Nominación de Cuenta"
description: "Formulario interno de nominación para seleccionar cuentas estratégicas para el engagement AI Maturity Assessment"
author: "Paula Silva"
date: "2026-02-04"
version: "2.3.0"
status: "approved"
tags: ["assessment", "nominación", "interno", "forms", "es"]
---

# AI Maturity Assessment — Formulario de Nominación de Cuenta

> Nomine una cuenta estratégica para un engagement exclusivo de AI Maturity Assessment — una experiencia VIP dedicada que consiste en 6 sesiones durante 12 horas.

## Change Log

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 2.3.0 | 2026-02-04 | Paula Silva | Formato estructurado con frontmatter YAML, TOC, reglas de validación actualizadas |
| 2.0.0 | 2025-10-15 | Paula Silva | Formulario inicial de nominación |

## Table of Contents

- [1. Visión General](#1-visión-general)
- [2. Campos del Formulario](#2-campos-del-formulario)
- [3. Notas de Implementación](#3-notas-de-implementación)

---

## 1. Visión General

**Título:** AI Maturity Assessment — Nominación de Cuenta

**Descripción:** Nomine su cuenta estratégica para un engagement exclusivo de AI Maturity Assessment. Esta es una experiencia VIP dedicada para una sola cuenta, que consiste en 6 sesiones durante 12 horas. Todos los campos son obligatorios.

---

## 2. Campos del Formulario

### 2.1 TPID

| Propiedad | Valor |
|-----------|-------|
| **Tipo** | Texto corto |
| **Validación** | Obligatorio |
| **Placeholder** | Ingrese el TPID de la cuenta |

### 2.2 Nombre de la Cuenta

| Propiedad | Valor |
|-----------|-------|
| **Tipo** | Texto corto |
| **Validación** | Obligatorio |
| **Placeholder** | Ingrese el nombre de la cuenta |

### 2.3 Alias del Account Executive

| Propiedad | Valor |
|-----------|-------|
| **Tipo** | Texto corto |
| **Validación** | Obligatorio |
| **Placeholder** | ej., johndoe |

### 2.4 Alias del Solution Specialist

| Propiedad | Valor |
|-----------|-------|
| **Tipo** | Texto corto |
| **Validación** | Obligatorio |
| **Placeholder** | ej., janesmith |

### 2.5 Contacto Principal del Cliente — Nombre

| Propiedad | Valor |
|-----------|-------|
| **Tipo** | Texto corto |
| **Validación** | Obligatorio |
| **Placeholder** | Nombre completo del contacto |

### 2.6 Contacto Principal del Cliente — Cargo

| Propiedad | Valor |
|-----------|-------|
| **Tipo** | Texto corto |
| **Validación** | Obligatorio |
| **Placeholder** | ej., CTO, VP de Ingeniería |

### 2.7 Contacto Principal del Cliente — Email

| Propiedad | Valor |
|-----------|-------|
| **Tipo** | Texto corto (formato email) |
| **Validación** | Obligatorio, Formato email |
| **Placeholder** | contacto@empresa.com |

### 2.8 Número de Participantes de la Cuenta

| Propiedad | Valor |
|-----------|-------|
| **Tipo** | Número |
| **Validación** | Obligatorio, Mínimo 3 |
| **Placeholder** | Cuántas personas participarán (recomendado: 3–8) |

### 2.9 Idioma Preferido

| Propiedad | Valor |
|-----------|-------|
| **Tipo** | Opción (Botones de radio) |
| **Validación** | Obligatorio |
| **Opción 1** | Inglés |
| **Opción 2** | Español |
| **Opción 3** | Portugués (Brasil) |

### 2.10 Industria / Segmento de la Cuenta

| Propiedad | Valor |
|-----------|-------|
| **Tipo** | Opción (Desplegable) |
| **Validación** | Obligatorio |
| **Opción 1** | Servicios Financieros |
| **Opción 2** | Salud |
| **Opción 3** | Retail |
| **Opción 4** | Manufactura |
| **Opción 5** | Tecnología |
| **Opción 6** | Gobierno |
| **Opción 7** | Energía |
| **Opción 8** | Otro |

### 2.11 ¿Por qué esta cuenta es adecuada para el AI Maturity Assessment?

| Propiedad | Valor |
|-----------|-------|
| **Tipo** | Texto largo |
| **Validación** | Obligatorio |
| **Placeholder** | Describa por qué esta cuenta se beneficiaría del AI Maturity Assessment (ej., importancia estratégica, iniciativas de IA, objetivos de transformación) |

### 2.12 ¿Tiene una oportunidad existente para esta cuenta?

| Propiedad | Valor |
|-----------|-------|
| **Tipo** | Opción (Botones de radio) |
| **Validación** | Obligatorio |
| **Opción 1** | Sí, tengo una oportunidad existente |
| **Opción 2** | No, esto ayudará a crear nuevo pipeline |

### 2.13 ID de Oportunidad

> **Lógica de ramificación:** Mostrar solo si se selecciona "Sí" en la pregunta 2.12.

| Propiedad | Valor |
|-----------|-------|
| **Tipo** | Texto corto |
| **Validación** | Obligatorio si se selecciona "Sí" |
| **Placeholder** | Ingrese el ID de la Oportunidad de MSX/CRM |

### 2.14 ¿Cómo ayudará este assessment a crear nuevo pipeline?

> **Lógica de ramificación:** Mostrar solo si se selecciona "No" en la pregunta 2.12.

| Propiedad | Valor |
|-----------|-------|
| **Tipo** | Texto largo |
| **Validación** | Obligatorio si se selecciona "No" |
| **Placeholder** | Describa las oportunidades potenciales que este assessment podría generar (licencias GitHub Copilot, consumo Azure AI, servicios Platform Engineering) |

---

## 3. Notas de Implementación

- **Lógica de Ramificación:** Las preguntas 2.13 y 2.14 usan lógica condicional basada en la respuesta de la pregunta 2.12.
- **Todos los campos son OBLIGATORIOS** — sin campos opcionales.
- **Validación de email** debe estar habilitada para campos de correo electrónico.
- **Validación numérica** con valor mínimo de 3 para el conteo de participantes.
- Agregar un **mensaje de confirmación** después del envío agradeciendo al nominador.
- El assessment consiste en **6 sesiones x 2 horas = 12 horas** de engagement total.

---

*Software GBB Americas | AI Maturity Assessment Framework v2.3*
