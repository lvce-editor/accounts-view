export const isGithubAvatarUrl = (provider: string, avatarUrl: string | undefined): avatarUrl is string => {
  if (!avatarUrl || provider.toLowerCase() !== 'github' || !URL.canParse(avatarUrl)) {
    return false
  }
  const url = new URL(avatarUrl)
  return url.protocol === 'https:' && url.hostname === 'avatars.githubusercontent.com'
}
