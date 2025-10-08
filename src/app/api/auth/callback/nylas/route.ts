import { NextResponse } from 'next/server';
import { nylas } from "@/lib/nylas";
import { db } from '@/server/db';
import { cookies } from 'next/headers';

export async function GET(request: Request) {
    const userId = cookies().get('userId')?.value
    if (!userId) {
        return NextResponse.json({ error: "No user ID found" }, { status: 400 });
    }

    console.log("Received callback from Nylas");
    const url = new URL(request.url);
    const code = url.searchParams.get('code');

    if (!code) {
        return NextResponse.json({ error: "No authorization code returned from Nylas" }, { status: 400 });
    }

    const codeExchangePayload = {
        clientSecret: process.env.NYLAS_API_KEY as string,
        clientId: process.env.NYLAS_CLIENT_ID as string,
        redirectUri: `${process.env.NEXT_PUBLIC_URL}/api/auth/callback/nylas`,
        code,
    };

    try {
        const response = await nylas.auth.exchangeCodeForToken(codeExchangePayload);
        const { grantId } = response;

        // Instead of creating a Grant record, we'll update the Account model
        // Generate a token for the account
        const token = crypto.randomUUID()

        // Check if an account with this grantId already exists
        let account = await db.account.findUnique({
            where: {
                token: grantId
            }
        });

        if (account) {
            // Update existing account
            account = await db.account.update({
                where: {
                    token: grantId
                },
                data: {
                    token: grantId,
                    userId: userId,
                }
            });
        } else {
            // Create new account
            account = await db.account.create({
                data: {
                    id: grantId,
                    token: grantId,
                    userId: userId,
                    provider: 'Nylas',
                    emailAddress: '', // Will be updated when we fetch account details
                    name: 'Nylas Account'
                }
            });
        }

        return NextResponse.json({ message: "OAuth2 flow completed successfully for account ID: " + account.id });
    } catch (error) {
        console.error("Nylas OAuth error:", error);
        return NextResponse.json({ error: "Failed to exchange authorization code for token" }, { status: 500 });
    }
}