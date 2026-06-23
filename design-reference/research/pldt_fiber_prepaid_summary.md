# PLDT Home Fiber Prepaid: Build Team Specification Summary

This document provides a human-readable overview of the PLDT Home Fiber Prepaid service mechanics, designed to accompany the structured JSON data model. It outlines the pricing structure, identifier formats, and loading channels required to build the demo experience.

## Denomination Matrix

The PLDT Home Fiber Prepaid service operates on a pay-per-use model, offering unlimited fiber internet with no lock-in periods. The pricing structure is organized into a matrix based on speed tiers and load validity periods. 

The service offers three speed tiers: 50 Mbps, 100 Mbps, and 300 Mbps. Customers can choose validity periods ranging from 1 day to a full year (365 days). The entry-level 50 Mbps tier starts at ₱50 for a single day, scaling up to ₱6,999 for a 365-day load. The mid-tier 100 Mbps option begins at ₱99 per day, reaching ₱9,999 for an annual subscription. For heavy users, the 300 Mbps tier starts at ₱199 daily and extends to ₱14,999 for 365 days. 

This matrix allows users to select packages that align with their household bandwidth needs and budget constraints, providing significant savings on daily costs when opting for longer validity periods.

## Identifiers: Account Number vs. Modem Serial Number

A critical distinction for the user experience design is the difference between the account number and the modem serial number.

The **Account Number** is the primary identifier required by PLDT systems to process a load transaction. It is a strict 10-digit numeric sequence. While it is the necessary input for loading, it is often difficult for users to memorize or locate quickly. It can be found on the modem sticker, in activation SMS messages, or within the MyHome portal.

The **Modem Serial Number**, on the other hand, is the physical device identifier printed prominently on the Optical Network Terminal (ONT) or modem label. Its format varies by manufacturer. Huawei devices typically use a 12-character format starting with "HWTC" followed by eight alphanumeric characters. ZTE devices follow a similar structure, starting with "ZTEG", while Nokia devices begin with "ALCL". 

The hero feature of this demo leverages the physical accessibility of the modem serial number. By allowing the user to scan the modem serial number with their phone camera, the application can perform a backend lookup to resolve the corresponding 10-digit account number, eliminating the friction of manual entry.

## Loading Channels and User Flows

Customers currently have several primary channels for reloading their Fiber Prepaid accounts, each with specific navigation paths and potential pitfalls.

When using **GCash**, users must navigate through the "Load" menu to the "Broadband" section to find the PLDT Home Fiber Prepaid option. A common error occurs when users attempt to use the generic "Bills Payment" feature, which leads to transaction failures. Settlement is handled directly via the GCash wallet.

Similarly, within the **Maya** app, the correct path is through the "Shop" menu under the "Broadband" tab. Attempting to load via the "Bills" or "Maya Load" sections will result in errors. Payment is processed using the Maya wallet balance.

For users preferring the **PLDT myHome Web Portal**, a guest checkout option is available. After entering their account number, users select their desired load and proceed to checkout. A crucial step in this flow is the requirement to enter a 6-digit One-Time Password (OTP) sent via SMS or email to confirm the purchase intent. Settlement options include scanning a QR code with Maya or GCash, or using a debit or credit card.

## Business Rules

A key operational rule for the Fiber Prepaid service is the 180-day disconnection policy. If an account remains without an active load for 180 consecutive days, PLDT permanently disconnects the service, releases the physical port, and closes the account. To regain service, the customer must apply as a new subscriber and pay the initial installation fee.
