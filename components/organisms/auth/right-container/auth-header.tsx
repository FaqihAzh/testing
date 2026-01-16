import Image from 'next/image'

type Props = {
  isLoginPage: boolean
}
export const AuthHeader = (props: Props) => {
  return (
    <>
      <Image src="/images/Logo-PLN.png" alt="Logo-PLN" width={50} height={50} className="mb-4" />
      <div className="flex flex-col items-center">
        <h1 className="text-xl font-semibold">{props.isLoginPage ? 'Login' : 'Sign Up'} to CSMS</h1>
        <p className="text-text-muted text-xs">Masukkan kredensial Anda untuk melanjutkan</p>
      </div>
    </>
  )
}
