'use strict';

// Shared by the browser editor and Node calculation tests.
const EstimateModel = (() => {
  const TIER_CATALOG = {
    tier1: {
      id: 'tier1',
      name: 'Tier 1 – VALUE',
      shortName: 'Tier 1',
      retailSf: 160,
      thicknessLabel: '2 cm',
      colors: [
        { id: 's-miami-white', name: 'Miami White', brand: 'Silestone (Quartz Group A)', thickness: '2 cm', slabSfCost: 16.98 },
        { id: 's-linen-cream', name: 'Linen Cream', brand: 'Silestone (Quartz Group A)', thickness: '2 cm', slabSfCost: 16.98 },
        { id: 's-grey-expo', name: 'Grey Expo', brand: 'Silestone (Quartz Group A)', thickness: '2 cm', slabSfCost: 16.98 },
        { id: 's-white-storm', name: 'White Storm', brand: 'Silestone (Quartz Group A)', thickness: '2 cm', slabSfCost: 19.94 },
        { id: 's-blanco-maple', name: 'Blanco Maple', brand: 'Silestone (Quartz Group A)', thickness: '2 cm', slabSfCost: 21.33 },
        { id: 's-calacatta-tova', name: 'Calacatta Tova', brand: 'Silestone (Quartz Group A)', thickness: '2 cm', slabSfCost: 21.33 },
        { id: 's-desert-silver', name: 'Desert Silver', brand: 'Silestone (Quartz Group A)', thickness: '2 cm', slabSfCost: 21.33 },
        { id: 'g-caledonia', name: 'Caledonia', brand: 'Sensa (Granite Group 2)', thickness: '2 cm', slabSfCost: 11.67 },
        { id: 'g-silver-blue', name: 'Silver Blue', brand: 'Sensa (Granite Group 2)', thickness: '2 cm', slabSfCost: 12.35 },
        { id: 'g-white-napoli', name: 'White Napoli', brand: 'Sensa (Granite Group 2)', thickness: '2 cm', slabSfCost: 11.67 },
        { id: 'g-majestic-white', name: 'Majestic White 19', brand: 'Sensa (Granite Group 2)', thickness: '2 cm', slabSfCost: 11.67 },
      ]
    },
    tier2: {
      id: 'tier2',
      name: 'Tier 2 – CORE',
      shortName: 'Tier 2',
      retailSf: 189,
      thicknessLabel: '2 cm',
      colors: [
        { id: 's-bronze-rivers', name: 'Bronze Rivers', brand: 'Silestone (Quartz Group B)', thickness: '2 cm', slabSfCost: 25.98 },
        { id: 's-blanco-zeus', name: 'Blanco Zeus', brand: 'Silestone (Quartz Group B)', thickness: '2 cm', slabSfCost: 25.98 },
        { id: 's-lagoon', name: 'Lagoon', brand: 'Silestone (Quartz Group B)', thickness: '2 cm', slabSfCost: 25.98 },
        { id: 's-eternal-statuario', name: 'Eternal Statuario', brand: 'Silestone (Quartz Group B)', thickness: '2 cm', slabSfCost: 27.43 },
        { id: 's-charcoal-soapstone', name: 'Charcoal Soapstone (Polished)', brand: 'Silestone (Quartz Group B)', thickness: '2 cm', slabSfCost: 25.98 },
        { id: 's-pearl-jasmine', name: 'Pearl Jasmine (Polished)', brand: 'Silestone (Quartz Group B)', thickness: '2 cm', slabSfCost: 25.98 },
        { id: 'g-blue-pearl', name: 'Blue Pearl', brand: 'Sensa (Granite Groups 3 & 4)', thickness: '2 cm', slabSfCost: 19.22 },
        { id: 'g-caroline-summer', name: 'Caroline Summer', brand: 'Sensa (Granite Groups 3 & 4)', thickness: '2 cm', slabSfCost: 21.56 },
        { id: 'g-snowfall', name: 'Snowfall', brand: 'Sensa (Granite Groups 3 & 4)', thickness: '2 cm', slabSfCost: 19.01 },
        { id: 'g-white-macaubas', name: 'White Macaubas Quartzite', brand: 'Sensa (Granite Groups 3 & 4)', thickness: '2 cm', slabSfCost: 24.98 },
      ]
    },
    tier3: {
      id: 'tier3',
      name: 'Tier 3 – PREMIUM',
      shortName: 'Tier 3',
      retailSf: 210,
      thicknessLabel: '2 cm',
      colors: [
        { id: 's-calacatta-gold-pol', name: 'Et. Calacatta Gold (Polished)', brand: 'Silestone (Quartz Groups C & D)', thickness: '2 cm', slabSfCost: 30.06 },
        { id: 's-calacatta-gold-suede', name: 'Et. Calacatta Gold (Suede)', brand: 'Silestone (Quartz Groups C & D)', thickness: '2 cm', slabSfCost: 37.24 },
        { id: 's-ethereal-noctis', name: 'Ethereal Noctis', brand: 'Silestone (Quartz Groups C & D)', thickness: '2 cm', slabSfCost: 30.06 },
        { id: 's-parisien-bleu', name: 'Parisien Bleu', brand: 'Silestone (Quartz Groups C & D)', thickness: '2 cm', slabSfCost: 32.08 },
        { id: 's-marquina', name: 'Et. Marquina', brand: 'Silestone (Quartz Groups C & D)', thickness: '2 cm', slabSfCost: 33.86 },
        { id: 's-ethereal-glow', name: 'Ethereal Glow', brand: 'Silestone (Quartz Groups C & D)', thickness: '2 cm', slabSfCost: 33.86 },
        { id: 's-ethereal-haze', name: 'Ethereal Haze', brand: 'Silestone (Quartz Groups C & D)', thickness: '2 cm', slabSfCost: 33.86 },
        { id: 's-jardin-emerald', name: 'Jardin Emerald', brand: 'Silestone (Quartz Groups C & D)', thickness: '2 cm', slabSfCost: 33.86 },
        { id: 's-versailles-ivory', name: 'Versailles Ivory', brand: 'Silestone (Quartz Groups C & D)', thickness: '2 cm', slabSfCost: 33.86 },
        { id: 'g-taj-mahal', name: 'Taj Mahal Quartzite', brand: 'Sensa Quartzite', thickness: '2 cm', slabSfCost: 34.84 },
      ]
    },
    tier4: {
      id: 'tier4',
      name: 'Tier 4 – ULTRA PREMIUM',
      shortName: 'Tier 4',
      retailSf: 218,
      thicknessLabel: '1.2 cm (Miter Std)',
      colors: [
        { id: 'd-arga', name: 'Arga', brand: 'Dekton (1.2cm)', thickness: '1.2 cm', slabSfCost: 19.86 },
        { id: 'd-bergen', name: 'Bergen', brand: 'Dekton (1.2cm)', thickness: '1.2 cm', slabSfCost: 19.86 },
        { id: 'd-entzo', name: 'Entzo Calacatta', brand: 'Dekton (1.2cm)', thickness: '1.2 cm', slabSfCost: 19.86 },
        { id: 'd-laurent', name: 'Laurent', brand: 'Dekton (1.2cm)', thickness: '1.2 cm', slabSfCost: 19.86 },
        { id: 'd-rem', name: 'Rem', brand: 'Dekton (1.2cm)', thickness: '1.2 cm', slabSfCost: 19.86 },
        { id: 'd-awake', name: 'Awake', brand: 'Dekton (1.2cm)', thickness: '1.2 cm', slabSfCost: 25.30 },
        { id: 'd-trance', name: 'Trance', brand: 'Dekton (1.2cm)', thickness: '1.2 cm', slabSfCost: 25.30 },
        { id: 'd-borealis', name: 'Borealis', brand: 'Dekton (1.2cm)', thickness: '1.2 cm', slabSfCost: 25.30 },
      ]
    }
  };

  // Saved jobs without a pricingVersion use the original GitHub schedule.
  const PROGRAM_PRICING = '2026-11';
  const PROGRAM_TIER_RATES = { tier1: 130, tier2: 150, tier3: 175, tier4: 205 };
  const ADDON_GROUPS = [
    {
      title: 'Sink & Cooktop Cutouts',
      items: [
        { id: 'undermountSink', fileId: 'undermount_sink', name: 'Undermount Sink Cutout', unit: 'Each', retailLive: 250, retailTarget: 250, cogs: 75 },
        { id: 'cooktopCutout', fileId: 'cooktop_dropin_cutout', name: 'Cooktop / Drop-In Sink Cutout', unit: 'Each', retailLive: 125, retailTarget: 125, cogs: 50, firstIncluded: true },
      ]
    },
    {
      title: 'Fabrication & Edge Upgrades',
      items: [
        { id: 'waterfall', fileId: 'waterfall', programCogs: 900, name: 'Waterfall Panel (36"×28")', unit: 'Each', retailLive: 1700, retailTarget: 1700, cogs: 816, addsNetSf: 7 },
        { id: 'miterEdge', fileId: 'miter_edge', programCogs: 15, name: 'Miter Edge (Non-Dekton)', unit: 'LF', retailLive: 30, retailTarget: 30, cogs: 14.40, nonDektonOnly: true },
        { id: 'outletCutout', fileId: 'outlet_cutouts', programCogs: 10, name: 'Outlet Cutout', unit: 'Each', retailLive: 25, retailTarget: 25, cogs: 12 },
      ]
    },
    {
      title: 'Demolition & Site Logistics',
      items: [
        { id: 'demoStone', fileId: 'demo_stone', name: 'Demo Stone', unit: 'SF', retailLive: 21, retailTarget: 21, cogs: 10, hasAutoFillSf: true },
        { id: 'demoLam', fileId: 'demo_ss_laminate', name: 'Demo SS or Laminate', unit: 'SF', retailLive: 11, retailTarget: 11, cogs: 5, hasAutoFillSf: true },
        { id: 'demoTile', fileId: 'demo_tile', name: 'Demo Tile', unit: 'SF', retailLive: 21, retailTarget: 21, cogs: 10, hasAutoFillSf: true },
        { id: 'extraCarry', fileId: 'oversize_piece', programCogs: 150, name: 'Oversize Piece / Extra Man', unit: 'Each', retailLive: 250, retailTarget: 250, cogs: 120 },
        { id: 'highrise', fileId: 'highrise_fee', programCogs: 150, name: 'Highrise Fee', unit: 'Each', retailLive: 250, retailTarget: 250, cogs: 120 },
      ]
    },
    {
      title: 'Licensed Plumbing & Electrical',
      items: [
        { id: 'elecDisc', fileId: 'elec_disconnect', programCogs: 400, name: 'Electrical Disconnect (up to 5)', unit: 'Each', retailLive: 600, retailTarget: 654, cogs: 314.14 },
        { id: 'elecReconn', fileId: 'elec_reconnect', programCogs: 400, name: 'Electrical Reconnect (up to 5)', unit: 'Each', retailLive: 600, retailTarget: 654, cogs: 314.14 },
        { id: 'plumbDisc', fileId: 'plumb_disconnect', programCogs: 400, name: 'Plumbing Disconnect', unit: 'Sink', retailLive: 600, retailTarget: 600, cogs: 288 },
        { id: 'plumbKitchen', fileId: 'plumb_reconnect_kitchen', programCogs: 1000, name: 'Plumbing Reconnect – Kitchen', unit: 'Sink', retailLive: 1400, retailTarget: 1667, cogs: 800 },
        { id: 'plumbVanity', fileId: 'plumb_reconnect_vanity', name: 'Plumbing Reconnect – Vanity', unit: 'Sink', retailLive: 800, retailTarget: 1354, cogs: 650 },
        { id: 'showerPan', retired: true, name: 'Shower Pan Install (Standard)', unit: 'Each', retailLive: 1500, retailTarget: 1771, cogs: 850 },
      ]
    }
  ];

  const PROTECTION_PLAN_RETAIL = 399;
  const PROTECTION_PLAN_COGS = 191.52;
  const JUMBO_SLAB_SF = (327 * 159) / (30.48 ** 2);
  function installedRate(tier, pricingVersion) {
    return pricingVersion === PROGRAM_PRICING ? PROGRAM_TIER_RATES[tier.id] : tier.retailSf;
  }

  function addonCost(item, pricingVersion) {
    return pricingVersion === PROGRAM_PRICING ? (item.programCogs ?? item.cogs) : item.cogs;
  }

  function addonName(item, pricingVersion) {
    return item.id === 'waterfall' && pricingVersion === PROGRAM_PRICING ? 'Waterfall Panel (labor)' : item.name;
  }

  const HAWAII_GET_RATE = 0.04712;
  const COSTCO_OMS_MARGIN_RATE = 0.10;
  const COSTCO_CARD_MAILING_FEE = 1.87; // $1.40 + $0.47
  const ADDONS_BY_ID = new Map(ADDON_GROUPS.flatMap(group => group.items.map(item => [item.id, item])));

  function countedAddon(item) {
    return item.unit === 'Each' || item.unit === 'Sink';
  }

  function missingMiterLength(job) {
    return job.edgeProfile === 'Miter' && job.selectedTierId !== 'tier4' && !(job.addonQuantities?.miterEdge > 0);
  }

  function shopLaborBaseFor(job) {
    return job.shopLaborBase ?? (job.pricingVersion === PROGRAM_PRICING ? 45 : 50);
  }

  function getAddonRetail(item, mode) {
    return mode === 'live' ? item.retailLive : item.retailTarget;
  }

  function getEmptyAddonQuantities() {
    const q = {};
    ADDON_GROUPS.forEach(g => g.items.forEach(item => {
      q[item.id] = 0;
    }));
    return q;
  }

  function customLinesFor(job) {
    if (Array.isArray(job.customLines)) return job.customLines;
    if (!job.customScopeDesc && !job.customScopeRetail && !job.customScopeCogs) return [];
    return [{ description: job.customScopeDesc || '', qty: 1, retail: job.customScopeRetail || 0, cogs: job.customScopeCogs || 0 }];
  }

  // Keep dimensions at full precision. Round monetary lines when they become payable.
  function roundMoney(amount) {
    const cents = Math.abs(amount) * 100;
    return Math.sign(amount) * Math.round(cents + cents * Number.EPSILON) / 100;
  }

  function costcoShare(total) {
    return roundMoney(total * 0.80);
  }

  function formatMargin(percent) {
    if (!Number.isFinite(percent)) return 'N/A';
    if (percent < 40 && percent >= 39.995) return '<40.00%';
    return percent.toFixed(Math.abs(percent - 40) < 0.1 ? 2 : 1) + '%';
  }

  function formatPieceArea(sf) {
    return Number.isFinite(sf) ? sf.toFixed(2) + ' SF' : 'Check dimensions';
  }

  function pieceArea(piece, depthField) {
    const length = Number(piece.length);
    const depth = Number(piece[depthField]);
    if (!Number.isFinite(length) || !Number.isFinite(depth) || length < 0 || depth < 0) return NaN;
    const qty = piece.qty ?? 1;
    if (!Number.isSafeInteger(qty) || qty < 0) return NaN;
    return length * depth * qty / 144;
  }

  function totalPieceArea(pieces, depthField) {
    // Carry the lost low-order bits forward when adding many small pieces.
    let total = 0;
    let correction = 0;
    for (const piece of pieces) {
      const area = pieceArea(piece, depthField) - correction;
      const next = total + area;
      correction = (next - total) - area;
      total = next;
    }
    return total;
  }

  function roundAreaUnits(value, round) {
    // Decimal dimensions can put an exact billing boundary a few floating-point steps off.
    const boundary = round === Math.ceil ? Math.round(value) : Math.floor(value) + 0.5;
    const tolerance = 4 * Number.EPSILON * value;
    return round(Math.abs(value - boundary) <= tolerance ? boundary : value);
  }

  // Preserve the entered decimal inches through pricing. Converting to floating-point
  // SF first can move an exact half-cent onto the wrong side of the rounding boundary.
  function decimalFraction(value) {
    const [mantissa, exponent = '0'] = String(Number(value)).split('e');
    const [whole, fraction = ''] = mantissa.split('.');
    const places = fraction.length - Number(exponent);
    return {
      units: BigInt(whole + fraction) * 10n ** BigInt(Math.max(0, -places)),
      scale: 10n ** BigInt(Math.max(0, places))
    };
  }

  function measuredSquareInches(job) {
    let units = 0n;
    let scale = 1n;
    for (const [pieces, depthField] of [[job.counterPieces, 'width'], [job.splashPieces, 'height']]) {
      for (const piece of pieces) {
        const length = decimalFraction(piece.length);
        const depth = decimalFraction(piece[depthField]);
        const rowScale = length.scale * depth.scale;
        const commonScale = rowScale > scale ? rowScale : scale;
        const rowUnits = length.units * depth.units * BigInt(piece.qty ?? 1);
        units = units * (commonScale / scale) + rowUnits * (commonScale / rowScale);
        scale = commonScale;
      }
    }
    return { units, scale };
  }

  function priceMeasuredArea(area, ratePerSf, extraSf = 0, yieldPct = 100) {
    const squareFeetDivisor = 144n * area.scale;
    const netArea = area.units + BigInt(extraSf) * squareFeetDivisor;
    const yieldFraction = decimalFraction(yieldPct);
    const rateCents = BigInt(Math.round(ratePerSf * 100)); // Catalog rates are specified to cents.
    const numerator = netArea * rateCents * 100n * yieldFraction.scale;
    const divisor = squareFeetDivisor * yieldFraction.units;
    // Round the nonnegative line total half-up to a whole cent before converting to dollars.
    return Number((2n * numerator + divisor) / (2n * divisor)) / 100;
  }

  function validShopCardRate(rate) {
    return rate === 0.10 || rate === 0.15;
  }

  function validAddonQuantities(quantities, allowHistoricalCounts = false) {
    return Object.entries(quantities).every(([id, qty]) => {
      if (qty === 0) return true;
      const item = ADDONS_BY_ID.get(id);
      return item && Number.isFinite(qty) && qty > 0 &&
        (allowHistoricalCounts || !countedAddon(item) || Number.isSafeInteger(qty));
    });
  }

  function validJobOptions(job) {
    const between = (n, low, high) => Number.isFinite(n) && n >= low && n <= high;
    return [45, 50].includes(shopLaborBaseFor(job)) &&
      between(job.usableYieldPct ?? 80, 40, 100) &&
      ['none', 'percent', 'fixed'].includes(job.discountMode ?? 'none') &&
      (job.discountMode === 'none' || between(job.discountValue ?? 0, 0, Infinity)) &&
      customLinesFor(job).every(line => line && typeof line.description === 'string' &&
        [line.qty, line.retail, line.cogs].every(n => Number.isFinite(n) && n >= 0));
  }

  function calculateEstimate(job) {
    // Older editable files could contain negative direct amounts. Let the office open
    // those drafts for correction while preventing issue of a quote with those amounts.
    const officeAmounts = [job.extraDirectTpiPreTax ?? 0, job.extraDirectTpiCogs ?? 0, job.manualTotalWithTax ?? 0];
    if (missingMiterLength(job) || !validShopCardRate(job.shopCardRate) || !validAddonQuantities(job.addonQuantities ?? {}) ||
        !validJobOptions(job) || !officeAmounts.every(n => Number.isFinite(n) && n >= 0)) return null;
    const program = job.pricingVersion === PROGRAM_PRICING;
    const tier = TIER_CATALOG[job.selectedTierId];
    const color = tier.colors[job.selectedColorIndex] || tier.colors[0];
    const isDekton = tier.id === 'tier4';
    const counterSf = totalPieceArea(job.counterPieces, 'width');
    const splashSf = totalPieceArea(job.splashPieces, 'height');
    const billableStoneSf = counterSf + splashSf;
    if (!Number.isFinite(billableStoneSf)) return null;

    const includeProtection = job.includeProtection && (!program || billableStoneSf > 0);
    const protectionRetail = includeProtection ? PROTECTION_PLAN_RETAIL : 0;
    const protectionCogs = includeProtection ? (program ? 199 : PROTECTION_PLAN_COGS) : 0;
    const measuredArea = measuredSquareInches(job);
    const stoneRetail = priceMeasuredArea(measuredArea, installedRate(tier, job.pricingVersion));
    const customerStonePlusProtection = roundMoney(stoneRetail + protectionRetail);

    let extraNetSlabSf = 0;
    const activeAddonLines = [];

    ADDON_GROUPS.forEach(group => {
      group.items.forEach(item => {
        const disabled = item.nonDektonOnly && isDekton;
        const qty = disabled ? 0 : (job.addonQuantities?.[item.id] ?? 0);
        if (qty > 0) {
          const unitRetail = getAddonRetail(item, job.addonRateMode);
          const lineRetail = roundMoney((item.firstIncluded ? Math.max(0, qty - 1) : qty) * unitRetail);
          const lineCogs = roundMoney(qty * addonCost(item, job.pricingVersion));
          if (!program && item.addsNetSf) {
            extraNetSlabSf += qty * item.addsNetSf;
          }
          activeAddonLines.push({
            name: addonName(item, job.pricingVersion) + (item.firstIncluded ? ' (first included)' : ''),
            qty,
            unit: item.unit,
            retail: lineRetail,
            cogs: lineCogs
          });
        }
      });
    });

    const allCogsLines = [...activeAddonLines];
    for (const custom of customLinesFor(job)) {
      if (!custom.qty) continue;
      const line = {
        name: custom.description.trim() || 'Custom scope', qty: custom.qty, unit: 'Each',
        retail: roundMoney(custom.qty * custom.retail), cogs: roundMoney(custom.qty * custom.cogs)
      };
      if (line.retail || (program && custom.description.trim() && !line.cogs)) activeAddonLines.push(line);
      if (line.cogs) allCogsLines.push(line);
    }
    const extraDirectPreTax = roundMoney(job.extraDirectTpiPreTax ?? 0);
    const extraDirectCogs = roundMoney(job.extraDirectTpiCogs ?? 0);
    if (extraDirectCogs) {
      allCogsLines.push({ name: 'Extra Direct TPI Sub/COGS', qty: 1, unit: 'Job', cogs: extraDirectCogs });
    }

    const grossSubtotal = roundMoney(activeAddonLines.reduce((sum, line) => sum + line.retail, customerStonePlusProtection));
    let discountAmount = 0;
    let discountLabel = job.discountReason?.trim() || 'Promotional discount';
    if (job.discountMode === 'percent') {
      const pct = Math.min(100, job.discountValue || 0);
      discountAmount = roundMoney(grossSubtotal * pct / 100);
      discountLabel += ` (${pct}%)`;
    } else if (job.discountMode === 'fixed') {
      discountAmount = roundMoney(Math.min(grossSubtotal, job.discountValue || 0));
    }
    const estimatorPreTaxSubtotal = roundMoney(grossSubtotal - discountAmount);
    const estimatorGetTax = roundMoney(estimatorPreTaxSubtotal * HAWAII_GET_RATE);
    const estimatorTotalWithTax = roundMoney(estimatorPreTaxSubtotal + estimatorGetTax);
    const custPayCostco80 = costcoShare(estimatorTotalWithTax);
    const custPayTpi20 = roundMoney(estimatorTotalWithTax - custPayCostco80);
    const memberShopCardRebate = roundMoney(estimatorPreTaxSubtotal * job.shopCardRate);
    const memberNetEffectiveCost = roundMoney(estimatorTotalWithTax - memberShopCardRebate);

    const finalQuoteWithTax = roundMoney(job.manualTotalWithTax ?? estimatorTotalWithTax);
    const baseSubTotalPreTax = job.manualTotalWithTax == null
      ? estimatorPreTaxSubtotal : roundMoney(finalQuoteWithTax / (1 + HAWAII_GET_RATE));
    const totalPaidToCostco = costcoShare(finalQuoteWithTax);
    const omsEntryPreTax = costcoShare(baseSubTotalPreTax);
    // Allocate the tax cent to reconcile each party's billed total and the quote.
    const omsHawaiiGet = roundMoney(totalPaidToCostco - omsEntryPreTax);
    const tpiInstallBasePreTax = roundMoney(baseSubTotalPreTax - omsEntryPreTax);
    const extraDirectTax = roundMoney(extraDirectPreTax * HAWAII_GET_RATE);
    const totalBillActionFlow = roundMoney(finalQuoteWithTax - totalPaidToCostco + extraDirectPreTax + extraDirectTax);
    const tpiHawaiiGet = roundMoney(totalBillActionFlow - tpiInstallBasePreTax - extraDirectPreTax);
    const costcoMarginDed = roundMoney(omsEntryPreTax * COSTCO_OMS_MARGIN_RATE);
    const shopCardBasisAmount = job.shopCardOnFullBase ? baseSubTotalPreTax : omsEntryPreTax;
    const shopCardDed = roundMoney(shopCardBasisAmount * job.shopCardRate);
    const cardMailingFee = program && finalQuoteWithTax === 0 ? 0 : COSTCO_CARD_MAILING_FEE;
    const netCashPayoutFromCostco = roundMoney(omsEntryPreTax - costcoMarginDed - shopCardDed - cardMailingFee);
    const totalBizNetRevenuePreTax = roundMoney(netCashPayoutFromCostco + tpiInstallBasePreTax + extraDirectPreTax);

    const netStonePlusWfSf = billableStoneSf + extraNetSlabSf;
    const grossYieldSf = netStonePlusWfSf / ((job.usableYieldPct ?? 80) / 100);
    const exactSlabs = grossYieldSf / JUMBO_SLAB_SF;
    const slabsNeeded = roundAreaUnits(exactSlabs, Math.ceil);
    const remnantSf = Math.max(0, slabsNeeded * JUMBO_SLAB_SF - grossYieldSf);
    const materialCogs = priceMeasuredArea(measuredArea, color.slabSfCost, extraNetSlabSf, job.usableYieldPct ?? 80);
    const laborRate = shopLaborBaseFor(job) + (isDekton ? 30 : 0);
    const shopLaborCogs = priceMeasuredArea(measuredArea, laborRate);
    const subcontractorCosts = allCogsLines.reduce((sum, line) => sum + line.cogs, 0);
    const totalJobCogs = roundMoney(materialCogs + shopLaborCogs + protectionCogs + subcontractorCosts);
    const shopGrossProfit = roundMoney(totalBizNetRevenuePreTax - totalJobCogs);
    const revenueCents = Math.round(totalBizNetRevenuePreTax * 100);
    const profitCents = Math.round(shopGrossProfit * 100);
    // Reject totals that cannot be represented in cents, including overflowing products.
    if (![grossSubtotal, estimatorTotalWithTax, totalBillActionFlow, totalJobCogs, totalBizNetRevenuePreTax, shopGrossProfit]
        .every(amount => Number.isSafeInteger(Math.round(amount * 100)))) return null;
    const trueNetMarginPct = revenueCents > 0 ? profitCents * 100 / revenueCents : null;

    return {
      tier, color, counterSf, splashSf, billableStoneSf, includeProtection, protectionCogs,
      grossSubtotal, discountAmount, discountLabel, laborRate,
      customerStonePlusProtection, activeAddonLines, allCogsLines, estimatorPreTaxSubtotal,
      estimatorGetTax, estimatorTotalWithTax, custPayCostco80, custPayTpi20, memberShopCardRebate,
      memberNetEffectiveCost, finalQuoteWithTax, baseSubTotalPreTax, totalPaidToCostco,
      omsEntryPreTax, omsHawaiiGet, tpiInstallBasePreTax, extraDirectPreTax, totalBillActionFlow,
      tpiHawaiiGet, costcoMarginDed, shopCardDed, cardMailingFee, netCashPayoutFromCostco,
      totalBizNetRevenuePreTax, netStonePlusWfSf, grossYieldSf, exactSlabs, slabsNeeded, remnantSf,
      materialCogs, shopLaborCogs, totalJobCogs, shopGrossProfit, trueNetMarginPct,
      afJobNumber: job.afJobNumber, quoteDate: job.quoteDate, edgeProfile: job.edgeProfile,
      shopCardRate: job.shopCardRate, projectName: job.projectName || 'Costco Member Estimate'
    };
  }

  function formatCurrency(val, decimals = 2) {
    const num = Number(val) || 0;
    return '$' + num.toLocaleString('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
  }

  function discountTextFor(calc) {
    return calc.discountAmount ? calc.discountLabel + ': −' + formatCurrency(calc.discountAmount) : '';
  }

  function summarizeEstimate(calc) {
    return {
      tierShort: calc.tier.shortName,
      colorName: calc.color.name,
      billableSf: calc.billableStoneSf,
      finalTotalWithTax: calc.finalQuoteWithTax,
      netMarginPct: calc.trueNetMarginPct,
      shopGrossProfit: calc.shopGrossProfit,
      discountText: discountTextFor(calc)
    };
  }

  function validateEditableEstimate(job) {
    const textFields = ['projectName', 'jobOrderNumber', 'customerContact', 'repName'];
    const numberFields = ['shopCardRate', 'extraDirectTpiPreTax', 'extraDirectTpiCogs'];
    const flagFields = ['shopCardOnFullBase', 'includeProtection'];
    const validFields = job && textFields.every(key => typeof job[key] === 'string') &&
      numberFields.every(key => Number.isFinite(job[key])) &&
      flagFields.every(key => typeof job[key] === 'boolean') &&
      (job.manualTotalWithTax === null || (Number.isFinite(job.manualTotalWithTax) && job.manualTotalWithTax >= 0)) &&
      ['target', 'live'].includes(job.addonRateMode);

    if (!validFields) throw new Error('The editable estimate is missing valid job details.');
    if (!validShopCardRate(job.shopCardRate)) throw new Error('Choose an estimate with a 10% or 15% Shop Card rate.');
    const tier = Object.hasOwn(TIER_CATALOG, job.selectedTierId) && TIER_CATALOG[job.selectedTierId];
    if (!tier || !Number.isInteger(job.selectedColorIndex) || !tier.colors[job.selectedColorIndex]) {
      throw new Error('The saved material is unavailable in this calculator version.');
    }

    const validPieces = (pieces, depthField) => Array.isArray(pieces) && pieces.every(piece => {
      if (!piece || typeof piece.name !== 'string' || !Number.isFinite(piece.length) || !Number.isFinite(piece[depthField])) return false;
      if (depthField === 'width' && piece.includeInDemo !== undefined && typeof piece.includeInDemo !== 'boolean') return false;
      // Early releases could save negative dimensions. Reopen those rows for correction.
      return (piece.qty == null && (!job.pricingVersion || job.pricingVersion === 'original')) ||
        Number.isFinite(pieceArea(piece, depthField));
    });
    if (!validPieces(job.counterPieces, 'width') || !validPieces(job.splashPieces, 'height')) {
      throw new Error('The editable estimate contains invalid measurements.');
    }
    if (!job.addonQuantities || typeof job.addonQuantities !== 'object' || Array.isArray(job.addonQuantities) ||
        !validAddonQuantities(job.addonQuantities, true)) {
      throw new Error('The estimate contains an unknown add-on or an invalid add-on quantity.');
    }
    const optionalText = ['afJobNumber', 'edgeProfile', 'quoteDate', 'discountReason', 'customScopeDesc'];
    if (optionalText.some(key => job[key] != null && typeof job[key] !== 'string') ||
        (job.pricingVersion != null && !['original', PROGRAM_PRICING].includes(job.pricingVersion)) ||
        (job.customLines != null && !Array.isArray(job.customLines)) || !validJobOptions(job)) {
      throw new Error('The estimate contains invalid pricing, quantities, or costs.');
    }
  }

  function readEstimateFile(data) {
    if (data?.version === 'tpi-estimate-1') {
      validateEditableEstimate(data.job);
      return data.job;
    }
    if (data?.version !== 'tpi-costco-hawaii-v6') throw new Error('Choose a single estimate JSON file.');
    const tier = Object.values(TIER_CATALOG).find(t => t.colors.some(c => c.id === data.selectedColorId));
    if (!tier) throw new Error('The estimate contains an unknown material.');
    const addonQuantities = getEmptyAddonQuantities();
    const fileIds = new Set();
    for (const group of ADDON_GROUPS) {
      for (const item of group.items) {
        if (!item.fileId) continue;
        fileIds.add(item.fileId);
        addonQuantities[item.id] = data.addonQtys?.[item.fileId] ?? 0;
      }
    }
    if (!data.addonQtys || Object.entries(data.addonQtys).some(([key, qty]) => qty && !fileIds.has(key))) {
      throw new Error('The estimate contains unrecognized add-ons.');
    }
    function pieces(rows, depth) {
      if (!Array.isArray(rows)) throw new Error('Missing estimate measurements.');
      return rows.map(row => ({ name: row.label, qty: row.qty ?? 1, length: row.lengthIn, [depth]: row[depth + 'In'] }));
    }
    const job = {
      ...data, pricingVersion: PROGRAM_PRICING, addonRateMode: 'live', manualTotalWithTax: null,
      selectedTierId: tier.id, selectedColorIndex: tier.colors.findIndex(c => c.id === data.selectedColorId),
      counterPieces: pieces(data.counterPieces, 'width'), splashPieces: pieces(data.splashPieces, 'height'),
      addonQuantities
    };
    validateEditableEstimate(job);
    return job;
  }

  function savedDiscountText(job) {
    if (!job.discountMode || job.discountMode === 'none') return '';
    if (typeof job.summaryCache?.discountText === 'string') return job.summaryCache.discountText;
    try {
      validateEditableEstimate(job);
      const calc = calculateEstimate(job);
      if (calc) return discountTextFor(calc);
    } catch {
      // Historical records can still be viewed while their inputs need repair.
    }
    return 'Open the estimate to review the discount.';
  }

  function migrateSavedJob(job) {
    // Strip the retired input before old review files are stored or exported again.
    const retiredRate = job?.salesCommissionPct;
    if (job && Object.hasOwn(job, 'salesCommissionPct')) {
      job = { ...job };
      delete job.salesCommissionPct;
    }

    // Only the original bundled examples had hand-entered totals.
    const cache = job?.summaryCache;
    const oldKitchen = job?.id === 'job_sample_80sf' && cache?.billableSf === 90.67 &&
      cache.finalTotalWithTax === 20141.35 && cache.netMarginPct === 44.8;
    const oldCaliwag = job?.id === 'job_caliwag_split' && cache?.billableSf === 85.17 &&
      cache.finalTotalWithTax === 29002.34 && cache.netMarginPct === 45.1;
    const refreshSummary = oldKitchen || oldCaliwag || !cache;
    if (!refreshSummary && !retiredRate && cache.netMarginPct !== 0) return job;
    try {
      validateEditableEstimate(job);
      const summary = summarizeEstimate(calculateEstimate(job));
      if (refreshSummary) return { ...job, summaryCache: summary };
      // Only repair a historical 0% if it represented the absence of revenue.
      if (!retiredRate && summary.netMarginPct !== null) return job;
      return { ...job, summaryCache: { ...cache, netMarginPct: summary.netMarginPct, shopGrossProfit: summary.shopGrossProfit } };
    } catch {
      return job;
    }
  }

  function uid() {
    return 'p_' + Math.random().toString(36).substring(2, 9);
  }

  function buildSampleSavedJobs() {
    const sample1Addons = getEmptyAddonQuantities();
    sample1Addons.waterfall = 1;

    const sample2Addons = getEmptyAddonQuantities();
    sample2Addons.waterfall = 1;
    sample2Addons.demoStone = 112;
    sample2Addons.plumbDisc = 1;
    sample2Addons.plumbKitchen = 1;
    sample2Addons.outletCutout = 3;

    return [
      {
        id: 'job_sample_80sf',
        savedAt: new Date().toISOString(),
        projectName: 'Sample: 80 SF Kitchen + Waterfall',
        jobOrderNumber: 'OMS-80100',
        customerContact: '(808) 555-0142 • kahala.member@example.com',
        repName: 'TPI Field Rep',
        addonRateMode: 'target',
        selectedTierId: 'tier2',
        selectedColorIndex: 0, // Bronze Rivers
        shopCardRate: 0.10,
        shopCardOnFullBase: true,
        manualTotalWithTax: null,
        includeProtection: true,
        counterPieces: [
          { id: uid(), name: 'Kitchen Island', length: 96, width: 42 },
          { id: uid(), name: 'Perimeter Range Run', length: 120, width: 25.5 },
          { id: uid(), name: 'Perimeter Sink Run', length: 173.65, width: 25.5 }
        ],
        splashPieces: [
          { id: uid(), name: '4" Standard Backsplash', length: 384, height: 4 }
        ],
        addonQuantities: sample1Addons,
        customScopeDesc: '',
        customScopeRetail: 0,
        customScopeCogs: 0,
        extraDirectTpiPreTax: 0,
        extraDirectTpiCogs: 0
      },
      {
        id: 'job_caliwag_split',
        savedAt: new Date(Date.now() - 3600 * 1000 * 4).toISOString(),
        projectName: 'Caliwag - $29,002.34 Split',
        jobOrderNumber: 'OMS-80419',
        customerContact: '(808) 555-0188 • caliwag@example.com',
        repName: 'TPI Office',
        addonRateMode: 'target',
        selectedTierId: 'tier3',
        selectedColorIndex: 0, // Et. Calacatta Gold (Polished)
        shopCardRate: 0.10,
        shopCardOnFullBase: true,
        manualTotalWithTax: 29002.34,
        includeProtection: true,
        counterPieces: [
          { id: uid(), name: 'Main Kitchen Perimeter', length: 240, width: 25.5 },
          { id: uid(), name: 'Center Island', length: 108, width: 48 }
        ],
        splashPieces: [
          { id: uid(), name: '4" Perimeter Splash', length: 240, height: 4 }
        ],
        addonQuantities: sample2Addons,
        customScopeDesc: '',
        customScopeRetail: 0,
        customScopeCogs: 0,
        extraDirectTpiPreTax: 0,
        extraDirectTpiCogs: 0
      }
    ].map(job => ({ ...job, summaryCache: summarizeEstimate(calculateEstimate(job)) }));
  }

  return {
    TIER_CATALOG, PROGRAM_PRICING, ADDON_GROUPS, PROTECTION_PLAN_COGS, installedRate, addonCost,
    addonName, ADDONS_BY_ID, countedAddon, missingMiterLength, shopLaborBaseFor, getAddonRetail,
    getEmptyAddonQuantities, customLinesFor, roundMoney, formatMargin, formatPieceArea, pieceArea,
    totalPieceArea, roundAreaUnits, calculateEstimate, formatCurrency, discountTextFor, summarizeEstimate,
    validateEditableEstimate, readEstimateFile, savedDiscountText, migrateSavedJob, uid,
    buildSampleSavedJobs
  };
})();

if (typeof module !== 'undefined' && module.exports) module.exports = EstimateModel;
