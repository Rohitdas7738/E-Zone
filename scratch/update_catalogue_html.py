with open('E-Zone_Products_Catalogue.html', 'r', encoding='utf-8') as f:
    cat_text = f.read()

target = """      <tr>
        <td style="color: #94a3b8; font-size: 8.5px;">5</td>
        <td class="col-id">jj-rope-60leds-50m</td>"""

rows_to_insert = """      <tr>
        <td style="color: #94a3b8; font-size: 8.5px;">-</td>
        <td class="col-id">moving-rgb-rainbow-tube</td>
        <td class="col-product">
          <div>Moving RGB Rainbow tube</div>
          <div class="col-spec">Moving RGB Rainbow Tube featuring 96 auto-changing colorful light patterns, IP65 waterproof rating, unbreakable &amp; durable design.</div>
        </td>
        <td class="col-brand">
          <span class="brand-badge">Generic</span>
        </td>
        <td class="col-variants">-</td>
        <td class="col-price">₹179</td>
      </tr>
      <tr>
        <td style="color: #94a3b8; font-size: 8.5px;">-</td>
        <td class="col-id">rgb-tube-light</td>
        <td class="col-product">
          <div>RGB Tube Light</div>
          <div class="col-spec">RGB Tube Light linear batten fixture with multicolor ambient glow, sleek profile, energy saving decorative illumination.</div>
        </td>
        <td class="col-brand">
          <span class="brand-badge">Generic</span>
        </td>
        <td class="col-variants">-</td>
        <td class="col-price">₹199</td>
      </tr>
"""

if 'moving-rgb-rainbow-tube' not in cat_text:
    cat_text = cat_text.replace(target, rows_to_insert + target)
    with open('E-Zone_Products_Catalogue.html', 'w', encoding='utf-8') as f:
        f.write(cat_text)
    print('Updated E-Zone_Products_Catalogue.html successfully!')
else:
    print('Already present in E-Zone_Products_Catalogue.html')
