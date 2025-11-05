export const generateQRValue = (type, data) => {
  switch (type) {
    case 'url':
      return data.url || '';

    case 'maps':
      if (data.latitude && data.longitude) {
        return `https://www.google.com/maps?q=${data.latitude},${data.longitude}${
          data.placeName ? `(${encodeURIComponent(data.placeName)})` : ''
        }`;
      }
      return '';

    case 'wifi':
      if (data.ssid) {
        return `WIFI:T:${data.encryption || 'WPA'};S:${data.ssid};P:${data.password || ''};H:${
          data.hidden ? 'true' : 'false'
        };;`;
      }
      return '';

    case 'email':
      if (data.email) {
        let mailto = `mailto:${data.email}`;
        const params = [];
        if (data.subject) params.push(`subject=${encodeURIComponent(data.subject)}`);
        if (data.body) params.push(`body=${encodeURIComponent(data.body)}`);
        if (params.length > 0) mailto += `?${params.join('&')}`;
        return mailto;
      }
      return '';

    case 'phone':
      return data.phone ? `tel:${data.phone}` : '';

    case 'sms':
      if (data.phone) {
        return `sms:${data.phone}${data.message ? `?body=${encodeURIComponent(data.message)}` : ''}`;
      }
      return '';

    case 'vcard':
      if (data.firstName || data.lastName) {
        let vcard = 'BEGIN:VCARD\nVERSION:3.0\n';
        vcard += `N:${data.lastName || ''};${data.firstName || ''};;;\n`;
        vcard += `FN:${data.firstName || ''} ${data.lastName || ''}\n`;
        if (data.organization) vcard += `ORG:${data.organization}\n`;
        if (data.phone) vcard += `TEL:${data.phone}\n`;
        if (data.email) vcard += `EMAIL:${data.email}\n`;
        if (data.website) vcard += `URL:${data.website}\n`;
        if (data.address) vcard += `ADR:;;${data.address};;;;\n`;
        vcard += 'END:VCARD';
        return vcard;
      }
      return '';

    case 'text':
      return data.text || '';

    case 'instagram':
      return data.username ? `https://instagram.com/${data.username}` : '';

    case 'facebook':
      if (data.username) {
        return data.username.startsWith('http')
          ? data.username
          : `https://facebook.com/${data.username}`;
      }
      return '';

    case 'twitter':
      return data.username ? `https://twitter.com/${data.username}` : '';

    default:
      return '';
  }
};