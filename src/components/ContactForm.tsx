import { useState, type FormEvent } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { buildWhatsAppLink } from '@/lib/whatsapp';
import { submitLead } from '@/lib/leads';
import { productLines, type ProductLineId } from '@/lib/site-config';

type Interes = 'consumidor' | 'mayorista';
type Status = 'idle' | 'submitting' | 'success' | 'error';

interface FormState {
  nombre: string;
  telefono: string;
  interes: Interes;
  producto: ProductLineId | 'no-seguro' | '';
  mensaje: string;
}

const initialState: FormState = {
  nombre: '',
  telefono: '',
  interes: 'consumidor',
  producto: '',
  mensaje: '',
};

function labelsFor(form: FormState) {
  const productoLabel = productLines.find((p) => p.id === form.producto)?.name ?? 'No estoy seguro';
  const interesLabel = form.interes === 'mayorista' ? 'Mayorista' : 'Consumidor final';
  return { productoLabel, interesLabel };
}

function buildFallbackWhatsAppMessage(form: FormState) {
  const { productoLabel, interesLabel } = labelsFor(form);
  return [
    `Hola, soy ${form.nombre || '(sin nombre)'}.`,
    `Tipo de interés: ${interesLabel}.`,
    `Producto de interés: ${productoLabel}.`,
    form.mensaje.trim() ? `Mensaje: ${form.mensaje.trim()}` : null,
    form.telefono ? `Mi teléfono de contacto: ${form.telefono}.` : null,
  ]
    .filter(Boolean)
    .join('\n');
}

export default function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<Status>('idle');

  function validate(): boolean {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.nombre.trim()) next.nombre = 'Ingresa tu nombre completo';
    if (!form.telefono.trim()) next.telefono = 'Ingresa un teléfono de contacto';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validate()) return;

    setStatus('submitting');
    const { productoLabel, interesLabel } = labelsFor(form);
    const result = await submitLead({
      nombre: form.nombre,
      telefono: form.telefono,
      interes: interesLabel,
      producto: productoLabel,
      mensaje: form.mensaje,
    });

    if (result.ok) {
      setStatus('success');
      setForm(initialState);
    } else {
      setStatus('error');
    }
  }

  function handleReset() {
    setForm(initialState);
    setErrors({});
    setStatus('idle');
  }

  if (status === 'success') {
    return (
      <div className="grid gap-4 rounded-2xl bg-cream/95 p-6 text-center text-ink shadow-lg">
        <h3 className="font-display text-2xl uppercase text-brand">¡Gracias!</h3>
        <p className="text-sm text-muted-foreground">Recibimos tu consulta, te contactaremos pronto.</p>
        <Button variant="outline" onClick={handleReset} className="mx-auto">
          Enviar otra consulta
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-4 rounded-2xl bg-cream/95 p-6 text-ink shadow-lg"
      noValidate
    >
      <div className="grid gap-1.5">
        <Label htmlFor="nombre">Nombre completo</Label>
        <Input
          id="nombre"
          value={form.nombre}
          onChange={(e) => setForm({ ...form, nombre: e.target.value })}
          placeholder="Ej. María Montenegro"
          aria-invalid={Boolean(errors.nombre)}
          disabled={status === 'submitting'}
        />
        {errors.nombre && <p className="text-xs text-destructive">{errors.nombre}</p>}
      </div>

      <div className="grid gap-1.5">
        <Label htmlFor="telefono">Teléfono</Label>
        <Input
          id="telefono"
          type="tel"
          value={form.telefono}
          onChange={(e) => setForm({ ...form, telefono: e.target.value })}
          placeholder="Ej. 999 999 999"
          aria-invalid={Boolean(errors.telefono)}
          disabled={status === 'submitting'}
        />
        {errors.telefono && <p className="text-xs text-destructive">{errors.telefono}</p>}
      </div>

      <div className="grid gap-2">
        <Label>Tipo de interés</Label>
        <RadioGroup
          value={form.interes}
          onValueChange={(value) => setForm({ ...form, interes: value as Interes })}
          className="grid-flow-col justify-start gap-6"
        >
          <div className="flex items-center gap-2">
            <RadioGroupItem value="consumidor" id="interes-consumidor" disabled={status === 'submitting'} />
            <Label htmlFor="interes-consumidor" className="font-normal">
              Consumidor final
            </Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="mayorista" id="interes-mayorista" disabled={status === 'submitting'} />
            <Label htmlFor="interes-mayorista" className="font-normal">
              Mayorista
            </Label>
          </div>
        </RadioGroup>
      </div>

      <div className="grid gap-1.5">
        <Label htmlFor="producto">Producto de interés</Label>
        <Select
          value={form.producto}
          onValueChange={(value) => setForm({ ...form, producto: value as FormState['producto'] })}
        >
          <SelectTrigger id="producto" className="w-full" disabled={status === 'submitting'}>
            <SelectValue placeholder="Selecciona una opción" />
          </SelectTrigger>
          <SelectContent>
            {productLines.map((line) => (
              <SelectItem key={line.id} value={line.id}>
                {line.name}
              </SelectItem>
            ))}
            <SelectItem value="no-seguro">No estoy seguro</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-1.5">
        <Label htmlFor="mensaje">Mensaje</Label>
        <Textarea
          id="mensaje"
          value={form.mensaje}
          onChange={(e) => setForm({ ...form, mensaje: e.target.value })}
          placeholder="Cuéntanos qué necesitas…"
          disabled={status === 'submitting'}
        />
      </div>

      {status === 'error' && (
        <p className="text-xs text-destructive">
          No pudimos enviar tu consulta. Intenta de nuevo o escríbenos directo por WhatsApp.
        </p>
      )}

      <Button type="submit" disabled={status === 'submitting'} className="bg-brand text-cream hover:bg-brand-dark">
        {status === 'submitting' ? 'Enviando…' : 'Enviar consulta'}
      </Button>

      <a
        href={buildWhatsAppLink(buildFallbackWhatsAppMessage(form))}
        target="_blank"
        rel="noopener noreferrer"
        className="text-center text-xs font-semibold text-whatsapp underline-offset-2 hover:underline"
      >
        ¿Prefieres WhatsApp? Escríbenos directo
      </a>
    </form>
  );
}
