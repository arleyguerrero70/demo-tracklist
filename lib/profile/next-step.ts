// Where to go after saving /hello. Only two fixed destinations exist, so a
// tampered form value can never turn this into an open redirect.
export function destinationAfterHello(choice: string | null): '/avatar' | '/home' {
  return choice === 'avatar' ? '/avatar' : '/home'
}
