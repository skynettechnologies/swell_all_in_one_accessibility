import fetch from 'node-fetch';

export const config = {
  description: 'Send widget settings to external API',
  model: {
    events: ['updated'],
    collection: 'aioa',
    conditions: {
      $settings: {
        aioa: { widget_color_code: { $exists: true } }
      }
    }
  }
};

export default async function (req: SwellRequest) {
  const { aioa } = await req.swell.settings();

  const formdata = new FormData();
  formdata.append('u', req.url);
  formdata.append('widget_position', aioa.widget_position);
  formdata.append('widget_color_code', aioa.widget_color_code);
  formdata.append('widget_icon_type', aioa.widget_icon_type);
  formdata.append('widget_icon_size', aioa.widget_icon_size);
  formdata.append('widget_size', aioa.widget_size);

  formdata.append(
    'is_widget_custom_position',
    aioa.is_widget_custom_position ? '1' : '0'
  );

  formdata.append(
    'is_widget_custom_size',
    aioa.is_widget_custom_size ? '1' : '0'
  );

  formdata.append('widget_icon_size_custom', aioa.widget_icon_size_custom || '');
  formdata.append('widget_position_right', aioa.widget_position_right || '');
  formdata.append('widget_position_left', aioa.widget_position_left || '');
  formdata.append('widget_position_top', aioa.widget_position_top || '');
  formdata.append('widget_position_bottom', aioa.widget_position_bottom || '');

  console.log('Sending updated AIOA settings to external API :', formdata);
  const response = await fetch('https://ada.skynettechnologies.us/api/widget-setting-update-platform', {
    method: 'POST',
    body: formdata
  });

  const result = await response.text();
  return { status: 'ok', apiResponse: result };
}
