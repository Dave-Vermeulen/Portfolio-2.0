import {
  ORGANIZATION_SCALES,
  ORGANIZATION_SCALE_LABELS,
  STEPPER_BOUNDS,
} from '../../../lib/estimator/constants.js';
import { groupThousands } from '../../../lib/estimator/format.js';
import styles from './Estimator.module.css';

/** Radio group used for every "pick one" option. */
function Choice({ name, legend, value, options, onChange }) {
  return (
    <fieldset className={styles.choice}>
      <legend className={styles.choiceLegend}>{legend}</legend>
      <div className={styles.choiceRow}>
        {options.map((o) => (
          <label
            key={o.value}
            className={`${styles.pill} ${value === o.value ? styles.pillOn : ''}`}
          >
            <input
              type="radio"
              name={name}
              value={o.value}
              checked={value === o.value}
              onChange={() => onChange(o.value)}
              className={styles.srOnly}
            />
            <span className={styles.pillLabel}>{o.label}</span>
            {o.hint && <span className={styles.pillHint}>{o.hint}</span>}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** Number stepper with the go2tech bounds. */
function Stepper({ id, label, field, value, onChange }) {
  const { min, max } = STEPPER_BOUNDS[field];
  return (
    <div className={styles.stepper}>
      <label htmlFor={id} className={styles.choiceLegend}>
        {label}
      </label>
      <input
        id={id}
        type="number"
        inputMode="numeric"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(e.target.valueAsNumber)}
        className={styles.number}
      />
    </div>
  );
}

/**
 * The sizing controls for one selected item, chosen by its pricing model.
 * @param {{
 *   item: import('../../../data/catalog.js').CatalogItem,
 *   opts: import('../../../lib/estimator/scope.js').ItemOptions,
 *   onChange: (patch: object) => void,
 * }} props
 */
export default function ItemOptions({ item, opts, onChange }) {
  const p = item.pricing;
  const n = (k) => `${item.slug}-${k}`;
  switch (p.model) {
    case 'tiered':
      return (
        <Choice
          name={n('tier')}
          legend="Conversations per month"
          value={opts.tierId}
          onChange={(tierId) => onChange({ tierId })}
          options={p.tiers.map((t) => ({
            value: t.id,
            label: t.label,
            hint: `up to ${groupThousands(t.upTo)}`,
          }))}
        />
      );
    case 'per_marketplace':
      return (
        <>
          <Stepper
            id={n('mk')}
            label="Marketplaces (Takealot, Amazon SA, Makro)"
            field="marketplaceCount"
            value={opts.marketplaceCount}
            onChange={(marketplaceCount) => onChange({ marketplaceCount })}
          />
          <Choice
            name={n('sku')}
            legend="Catalogue size"
            value={opts.skuBandId}
            onChange={(skuBandId) => onChange({ skuBandId })}
            options={p.skuBands.map((b) => ({ value: b.id, label: b.label }))}
          />
        </>
      );
    case 'per_branch':
      return (
        <Stepper
          id={n('br')}
          label="Branches or facilities"
          field="branchCount"
          value={opts.branchCount}
          onChange={(branchCount) => onChange({ branchCount })}
        />
      );
    case 'org_scale':
      return (
        <Choice
          name={n('scale')}
          legend="Size of organisation"
          value={opts.scale}
          onChange={(scale) => onChange({ scale })}
          options={ORGANIZATION_SCALES.map((s) => ({
            value: s,
            label: ORGANIZATION_SCALE_LABELS[s],
          }))}
        />
      );
    case 'hosting_tier':
      return (
        <>
          <Choice
            name={n('tier')}
            legend="Hosting tier"
            value={opts.tierId}
            onChange={(tierId) => onChange({ tierId })}
            options={p.tiers.map((t) => ({ value: t.id, label: t.label, hint: t.fit }))}
          />
          <Stepper
            id={n('apps')}
            label="Sites or apps"
            field="appCount"
            value={opts.appCount}
            onChange={(appCount) => onChange({ appCount })}
          />
        </>
      );
    case 'hourly':
      return (
        <>
          <Choice
            name={n('size')}
            legend={p.billing === 'monthly' ? 'Hours per month' : 'Size of the job'}
            value={opts.sizeId}
            onChange={(sizeId) => onChange({ sizeId })}
            options={p.sizes.map((s) => ({
              value: s.id,
              label: `${s.label} · ${s.hours} h`,
              hint: s.fit,
            }))}
          />
        </>
      );
    default:
      return null;
  }
}
