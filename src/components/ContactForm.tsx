import { useState, type FormEvent } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { buildWhatsAppLink } from '@/lib/whatsapp';
import { productLines, type ProductLineId } from '@/lib/site-config';

type Interes = 'consumidor' | 'mayorista';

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

export default function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});

  function validate(): boolean {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.nombre.trim()) next.nombre = 'Ingresa tu nombre completo';
    if (!form.telefono.trim()) next.telefono = 'Ingresa un teléfono de contacto';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validate()) return;

    const productoLabel =
      productLines.find((p) => p.id === form.producto)?.name ?? 'No estoy seguro';
    const interesLabel = form.interes === 'mayorista' ? 'Mayorista' : 'Consumidor final';

    const message = [
      `Hola, soy ${form.nombre}.`,
      `Tipo de interés: ${interesLabel}.`,
      `Producto de interés: ${productoLabel}.`,
      form.mensaje.trim() ? `Mensaje: ${form.mensaje.trim()}` : null,
      `Mi teléfono de contacto: ${form.telefono}.`,
    ]
      .filter(Boolean)
      .join('\n');

    window.open(buildWhatsAppLink(message), '_blank', 'noopener,noreferrer');
    setForm(initialState);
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
            <RadioGroupItem value="consumidor" id="interes-consumidor" />
            <Label htmlFor="interes-consumidor" className="font-normal">
              Consumidor final
            </Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="mayorista" id="interes-mayorista" />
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
          <SelectTrigger id="producto" className="w-full">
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
        />
      </div>

      <Button type="submit" className="bg-whatsapp text-whatsapp-foreground hover:bg-whatsapp/90">
        Enviar consulta por WhatsApp
      </Button>
      <p className="text-xs text-muted-foreground">
        Al enviar, se abrirá WhatsApp con tu consulta ya escrita para que la confirmes y envíes.
      </p>
    </form>
  );
}
