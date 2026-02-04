export const cookieOptions = {
    sameSite: "lax",
    maxAge: 1000 * 60 * 60 * 24 * 2,
    secure: process.env.NODE_ENV === "production",
    httpOnly: true
}