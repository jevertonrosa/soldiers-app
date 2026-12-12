"use client";

import { Label, ListBox, Select } from "@heroui/react";

type Option<Value extends string> = { value: Value; label: string };

type PanelSelectProps<Value extends string> = {
  label: string;
  name?: string;
  options: readonly Option<Value>[];
  value?: Value;
  onChange?: (value: Value) => void;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  hideLabel?: boolean;
};

export function PanelSelect<Value extends string>({
  label, name, options, value, onChange, placeholder, required, disabled, hideLabel,
}: PanelSelectProps<Value>) {
  return (
    <Select
      aria-label={hideLabel ? label : undefined}
      className="panel-select"
      fullWidth
      isDisabled={disabled}
      isRequired={required}
      name={name}
      onChange={onChange && ((key) => {
        const option = options.find(({ value }) => value === key);
        if (option) onChange(option.value);
      })}
      placeholder={placeholder}
      value={value}
      variant="secondary"
    >
      {!hideLabel && <Label className="panel-select-label">{label}</Label>}
      <Select.Trigger className="panel-select-trigger">
        <Select.Value className="panel-select-value" />
        <Select.Indicator />
      </Select.Trigger>
      <Select.Popover className="panel-select-popover">
        <ListBox>
          {options.map((option) => (
            <ListBox.Item key={option.value} id={option.value} textValue={option.label} className="panel-select-option">
              <Label>{option.label}</Label>
              <ListBox.ItemIndicator />
            </ListBox.Item>
          ))}
        </ListBox>
      </Select.Popover>
    </Select>
  );
}
