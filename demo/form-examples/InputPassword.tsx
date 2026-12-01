import { InputPassword } from '../../src/entries/input-password';
import { useDemoLocale } from '../locale';

export default function AccountPassword() {
  const { t: dt } = useDemoLocale();
  return <InputPassword label={dt('密码')} autoComplete="new-password"
    placeholder={dt('请输入密码')} />;
}
