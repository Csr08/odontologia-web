import { r as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { a as MapPin, c as Facebook, i as Menu, l as Calendar, n as X, o as Mail, r as Phone, s as Instagram, t as Youtube } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DyEquTdJ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var hero_default = "/assets/hero-DbmLmzUl.jpg";
var smile_default = "/assets/smile-C-NaNk0i.jpg";
var clinic_default = "/assets/clinic-D0osR6B8.jpg";
var doctor_default = "/assets/doctor-B-LLR6tl.jpg";
var services = [
	{
		eyebrow: "Servicios Generales",
		title: "Coronas · Puentes · Endodoncia · Cirugía Oral · Sedación",
		cta: "Cuida tus dientes"
	},
	{
		eyebrow: "Prevención & Diagnóstico",
		title: "Higiene · Cuidado Continuo · Radiografías · Protectores",
		cta: "La clave de la salud dental"
	},
	{
		eyebrow: "Estética Dental",
		title: "Carillas de Porcelana · Invisalign · Blanqueamiento Láser · Bonding",
		cta: "Sé una estrella"
	},
	{
		eyebrow: "Reemplazo Dental",
		title: "Implantes Dentales · Boca Completa en un Día · Sobredentaduras",
		cta: "Recupera tu sonrisa"
	}
];
function Home() {
	const [open, setOpen] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background text-foreground",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "hidden border-b border-border/40 bg-background/80 py-2.5 text-xs tracking-[0.25em] uppercase text-muted-foreground md:block",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-7xl items-center justify-end gap-6 px-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "tel:+528112345678",
							className: "flex items-center gap-2 hover:text-gold transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-3 w-3" }), " (81) 1234-5678"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-border",
							children: "|"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "#contacto",
							className: "flex items-center gap-2 hover:text-gold transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "h-3 w-3" }), " Solicitar Cita"]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "sticky top-0 z-50 border-b border-border/40 bg-background/85 backdrop-blur-md",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-7xl items-center justify-between px-6 py-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "#",
							className: "flex items-baseline gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-display text-2xl tracking-tight text-foreground",
								children: "Pura"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-display text-2xl tracking-tight text-gold",
								children: "Sonrisa"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
							className: "hidden items-center gap-10 text-xs uppercase tracking-[0.28em] text-muted-foreground lg:flex",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "#inicio",
									className: "hover:text-gold transition-colors",
									children: "Inicio"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "#servicios",
									className: "hover:text-gold transition-colors",
									children: "Servicios"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "#implantes",
									className: "hover:text-gold transition-colors",
									children: "Implantes"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "#doctor",
									className: "hover:text-gold transition-colors",
									children: "Doctor"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "#clinica",
									className: "hover:text-gold transition-colors",
									children: "Clínica"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "#contacto",
									className: "hover:text-gold transition-colors",
									children: "Contacto"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#contacto",
							className: "hidden border border-gold px-5 py-2.5 text-[10px] uppercase tracking-[0.3em] text-gold transition-colors hover:bg-gold hover:text-primary-foreground lg:inline-block",
							children: "Agendar cita"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "lg:hidden text-foreground",
							onClick: () => setOpen(!open),
							"aria-label": "Menú",
							children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, {})
						})
					]
				}), open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "border-t border-border/40 px-6 py-6 lg:hidden",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
						className: "flex flex-col gap-5 text-xs uppercase tracking-[0.28em] text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#servicios",
								onClick: () => setOpen(false),
								children: "Servicios"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#implantes",
								onClick: () => setOpen(false),
								children: "Implantes"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#doctor",
								onClick: () => setOpen(false),
								children: "Doctor"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#clinica",
								onClick: () => setOpen(false),
								children: "Clínica"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#contacto",
								onClick: () => setOpen(false),
								className: "text-gold",
								children: "Agendar cita"
							})
						]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "inicio",
				className: "relative h-[88vh] min-h-[640px] w-full overflow-hidden",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: hero_default,
						alt: "Dentista revisando un escaneo dental 3D",
						width: 1920,
						height: 1280,
						className: "absolute inset-0 h-full w-full object-cover"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-r from-background via-background/70 to-background/20" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/40" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-6 pb-24",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "eyebrow mb-6",
								children: "Centro de Excelencia Dental"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
								className: "display max-w-3xl text-5xl text-foreground md:text-7xl lg:text-[5.5rem]",
								children: [
									"Donde el ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
										className: "text-gold not-italic",
										children: "arte"
									}),
									" y la ciencia",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									"transforman tu sonrisa."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-8 max-w-xl text-base leading-relaxed text-muted-foreground",
								children: "Una clínica boutique que combina tecnología de vanguardia con la calidez de un spa, para una experiencia dental verdaderamente única."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-10 flex flex-wrap items-center gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "#contacto",
									className: "border border-gold bg-gold px-8 py-4 text-[11px] uppercase tracking-[0.3em] text-primary-foreground transition-colors hover:bg-transparent hover:text-gold",
									children: "Consulta complementaria"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "#servicios",
									className: "border border-border px-8 py-4 text-[11px] uppercase tracking-[0.3em] text-foreground transition-colors hover:border-gold hover:text-gold",
									children: "Conoce nuestros servicios"
								})]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "border-t border-border/40 py-28",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto grid max-w-6xl gap-16 px-6 md:grid-cols-12",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "md:col-span-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow",
							children: "Bienvenido"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "display mt-6 text-4xl text-foreground md:text-5xl",
							children: "Una experiencia dental sin igual."
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-6 text-base leading-relaxed text-muted-foreground md:col-span-7 md:col-start-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Pura Sonrisa es un centro de excelencia único en odontología. Unimos arte y ciencia para mejorar la vida de nuestros pacientes en un entorno diseñado para tu tranquilidad." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Nuestras instalaciones, completamente nuevas y de última generación, trascienden los límites de la odontología tradicional gracias a la combinación de tecnología dental avanzada y un ambiente tipo spa que relaja desde el primer momento." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Ofrecemos una gama completa de servicios odontológicos generales y estéticos: odontología cosmética, reconstrucción de boca completa, implantes dentales, sedación, restauraciones y mantenimiento de higiene regular." })
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				id: "servicios",
				className: "border-t border-border/40 bg-card/40",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-7xl px-6 py-24",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-20 max-w-2xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow",
							children: "Nuestros Servicios"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "display mt-6 text-4xl text-foreground md:text-6xl",
							children: ["Cuidado integral, ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
								className: "text-gold not-italic",
								children: "a tu medida."
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-px bg-border/60 md:grid-cols-2",
						children: services.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "group relative bg-background p-10 transition-colors hover:bg-card md:p-14",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "eyebrow",
									children: s.eyebrow
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "display mt-6 text-2xl text-foreground md:text-3xl",
									children: s.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: "#contacto",
									className: "mt-10 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-gold",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: s.cta }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"aria-hidden": true,
										className: "h-px w-10 bg-gold transition-all group-hover:w-16"
									})]
								})
							]
						}, s.eyebrow))
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				id: "implantes",
				className: "border-t border-border/40",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto grid max-w-7xl items-stretch gap-0 px-0 md:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "relative h-[500px] md:h-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: smile_default,
							alt: "Sonrisa perfecta",
							loading: "lazy",
							width: 1080,
							height: 1600,
							className: "absolute inset-0 h-full w-full object-cover"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col justify-center px-8 py-20 md:px-16",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "eyebrow",
								children: "Implantes Dentales"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "display mt-6 text-4xl text-foreground md:text-5xl",
								children: [
									"Dientes nuevos.",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
										className: "text-gold not-italic",
										children: "En un solo día."
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-8 max-w-md text-base leading-relaxed text-muted-foreground",
								children: "Nuestro protocolo de implantes integrales restaura la función y la estética de tu sonrisa con resultados naturales y duraderos. Desde un implante único hasta una rehabilitación de boca completa, diseñamos cada tratamiento alrededor de ti."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-10 space-y-4 text-sm text-muted-foreground",
								children: [
									"Planificación digital 3D",
									"Cirugía guiada por computadora",
									"Materiales de grado premium",
									"Garantía de por vida"
								].map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-center gap-4 border-b border-border/40 pb-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-1 w-1 rounded-full bg-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "uppercase tracking-[0.2em] text-xs",
										children: f
									})]
								}, f))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#contacto",
								className: "mt-12 inline-block w-fit border border-gold px-7 py-4 text-[11px] uppercase tracking-[0.3em] text-gold transition-colors hover:bg-gold hover:text-primary-foreground",
								children: "Conoce el procedimiento"
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				id: "doctor",
				className: "border-t border-border/40 bg-card/40",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto grid max-w-7xl items-stretch gap-0 md:grid-cols-12",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col justify-center px-8 py-20 md:col-span-7 md:px-16",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "eyebrow",
								children: "Dr. Alejandro Vibert"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "display mt-6 text-4xl text-foreground md:text-5xl",
								children: "Una autoridad reconocida en odontología restauradora."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-8 text-base leading-relaxed text-muted-foreground",
								children: "El Dr. Vibert es considerado una autoridad líder en odontología restauradora e implantológica. Ha ayudado a atletas profesionales, actores y modelos a lograr sonrisas dignas de portada, con una filosofía centrada en el paciente que combina estética, juventud y un compromiso total con la salud bucal."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-12 grid grid-cols-3 gap-8 border-t border-border/40 pt-10",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "display text-4xl text-gold",
										children: "20+"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-[10px] uppercase tracking-[0.25em] text-muted-foreground",
										children: "Años de experiencia"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "display text-4xl text-gold",
										children: "5K"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-[10px] uppercase tracking-[0.25em] text-muted-foreground",
										children: "Sonrisas transformadas"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "display text-4xl text-gold",
										children: "100%"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-[10px] uppercase tracking-[0.25em] text-muted-foreground",
										children: "Compromiso"
									})] })
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "relative h-[600px] md:col-span-5 md:h-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: doctor_default,
							alt: "Dr. Alejandro Vibert",
							loading: "lazy",
							width: 1200,
							height: 1500,
							className: "absolute inset-0 h-full w-full object-cover"
						})
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				id: "clinica",
				className: "border-t border-border/40",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative h-[70vh] min-h-[500px] w-full overflow-hidden",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: clinic_default,
							alt: "Interior de la clínica",
							loading: "lazy",
							width: 1600,
							height: 1067,
							className: "absolute inset-0 h-full w-full object-cover"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-6 pb-20",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "eyebrow",
								children: "La Clínica"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "display mt-6 max-w-3xl text-4xl text-foreground md:text-6xl",
								children: ["Un santuario diseñado para tu ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
									className: "text-gold not-italic",
									children: "comodidad."
								})]
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "border-t border-border/40 py-28",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-4xl px-6 text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow",
							children: "Testimonios"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("blockquote", {
							className: "display mt-10 text-3xl leading-tight text-foreground md:text-5xl",
							children: [
								"“Nunca había experimentado tal nivel de profesionalismo y calidez.",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-gold",
									children: " Mi sonrisa cambió mi vida."
								}),
								"”"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-10 text-[10px] uppercase tracking-[0.35em] text-muted-foreground",
							children: "— María Fernanda · Paciente desde 2023"
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				id: "contacto",
				className: "border-t border-border/40 bg-card/40",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto grid max-w-7xl gap-16 px-6 py-24 md:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow",
							children: "Agenda tu Visita"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "display mt-6 text-4xl text-foreground md:text-6xl",
							children: [
								"Comienza tu",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
									className: "text-gold not-italic",
									children: "transformación."
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-8 max-w-md text-base leading-relaxed text-muted-foreground",
							children: "Ofrecemos una consulta complementaria para conocerte y diseñar el plan perfecto para tu sonrisa."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "mt-12 space-y-6 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-start gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "mt-1 h-4 w-4 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10px] uppercase tracking-[0.3em] text-muted-foreground",
										children: "Teléfono"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "tel:+528112345678",
										className: "mt-1 block text-foreground hover:text-gold",
										children: "(81) 1234-5678"
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-start gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "mt-1 h-4 w-4 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10px] uppercase tracking-[0.3em] text-muted-foreground",
										children: "Email"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "mailto:hola@purasonrisa.mx",
										className: "mt-1 block text-foreground hover:text-gold",
										children: "hola@purasonrisa.mx"
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-start gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "mt-1 h-4 w-4 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10px] uppercase tracking-[0.3em] text-muted-foreground",
										children: "Ubicación"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-foreground",
										children: "Av. Vasconcelos 1100, San Pedro, NL"
									})] })]
								})
							]
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						className: "space-y-6 border border-border/60 bg-background p-8 md:p-12",
						onSubmit: (e) => {
							e.preventDefault();
							alert("Gracias, te contactaremos pronto.");
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-[10px] uppercase tracking-[0.3em] text-muted-foreground",
								children: "Nombre"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								required: true,
								type: "text",
								className: "mt-3 w-full border-b border-border bg-transparent py-3 text-foreground outline-none focus:border-gold transition-colors"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-[10px] uppercase tracking-[0.3em] text-muted-foreground",
								children: "Email"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								required: true,
								type: "email",
								className: "mt-3 w-full border-b border-border bg-transparent py-3 text-foreground outline-none focus:border-gold transition-colors"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-[10px] uppercase tracking-[0.3em] text-muted-foreground",
								children: "Teléfono"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								required: true,
								type: "tel",
								className: "mt-3 w-full border-b border-border bg-transparent py-3 text-foreground outline-none focus:border-gold transition-colors"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-[10px] uppercase tracking-[0.3em] text-muted-foreground",
								children: "Mensaje"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								rows: 4,
								className: "mt-3 w-full border-b border-border bg-transparent py-3 text-foreground outline-none focus:border-gold transition-colors resize-none"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								className: "mt-6 w-full border border-gold bg-gold py-4 text-[11px] uppercase tracking-[0.3em] text-primary-foreground transition-colors hover:bg-transparent hover:text-gold",
								children: "Solicitar consulta"
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
				className: "border-t border-border/40 bg-background py-16",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-baseline gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-display text-2xl text-foreground",
								children: "Pura"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-display text-2xl text-gold",
								children: "Sonrisa"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 max-w-xs text-sm text-muted-foreground",
							children: "Centro de excelencia en odontología. Arte y ciencia al servicio de tu sonrisa."
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-sm text-muted-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[10px] uppercase tracking-[0.3em] text-foreground",
									children: "Horarios"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-4",
									children: "Lun – Vie · 9:00 – 19:00"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Sáb · 9:00 – 14:00" })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[10px] uppercase tracking-[0.3em] text-foreground",
							children: "Síguenos"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex gap-5 text-muted-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "#",
									"aria-label": "Instagram",
									className: "hover:text-gold transition-colors",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Instagram, { className: "h-5 w-5" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "#",
									"aria-label": "Facebook",
									className: "hover:text-gold transition-colors",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Facebook, { className: "h-5 w-5" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "#",
									"aria-label": "YouTube",
									className: "hover:text-gold transition-colors",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Youtube, { className: "h-5 w-5" })
								})
							]
						})] })
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto mt-16 max-w-7xl border-t border-border/40 px-6 pt-8 text-[10px] uppercase tracking-[0.3em] text-muted-foreground",
					children: [
						"© ",
						(/* @__PURE__ */ new Date()).getFullYear(),
						" Pura Sonrisa. Todos los derechos reservados."
					]
				})]
			})
		]
	});
}
//#endregion
export { Home as component };
