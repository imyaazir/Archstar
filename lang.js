// Language option. The app is written with Malayalam messages; in English mode they are swapped as they appear on screen.
// {} stands for a changing part (a name, a number). $1, $2 put it back in the English sentence.
(()=>{
const KEY='archstar-lang';let lang='en';try{lang=localStorage.getItem(KEY)||'en'}catch(e){}
const D=`
Password മറന്നോ?|Forgot password?
Remarks (Hold ആണെങ്കിൽ കാരണം നിർബന്ധം)|Remarks (reason required for Hold)
receive ചെയ്തിട്ടില്ല|Not received yet
{} എന്ന പേരിൽ receive ചെയ്യും|Will be received as $1
മുകളിൽ username (Admin ആണെങ്കിൽ email) എഴുതി അയക്കുക.|Enter your username above (Admin: your email), then send.
അയക്കുക|Send
Email-ൽ വന്ന code|Code from the email
പുതിയ password (8 അക്ഷരമെങ്കിലും)|New password (at least 8 characters)
Password വീണ്ടും|Password again
Password മാറ്റുക|Change password
ആദ്യ തവണ മാത്രം: Admin login ഉണ്ടാക്കുക. Claude തന്ന setup code വേണം.|First time only: create the Admin login. You need the setup code Claude gave you.
Password (8 അക്ഷരമെങ്കിലും)|Password (at least 8 characters)
Admin login ഉണ്ടാക്കുക|Create Admin login
വീണ്ടും ശ്രമിക്കുക|Try again
Quick: CRM-ൽ ഒറ്റ അമർത്തലിൽ മാറ്റാനുള്ള ബട്ടൺ. New, Advance, Order, Closed എന്നിവ app-ന്റെ കണക്കിന് വേണ്ടതിനാൽ പേര് മാറ്റാനേ കഴിയൂ.|Quick: a one-tap button in CRM. New, Advance, Order and Closed are needed for the app's counts, so they can only be renamed.
New quotation-ൽ വരേണ്ടവ|Shown in New quotation
വേണ്ടാത്തതിന്റെ ✓ ഒഴിവാക്കുക. പഴയ quotation-കളിലെ വിവരങ്ങൾ മായില്ല.|Untick what you don't need. Details in old quotations are kept.
✓ ഒഴിവാക്കിയാൽ പുതിയ quotation-ൽ വരില്ല.|Unticked items won't appear in new quotations.
മാറ്റം പുതിയ orders-ന് മാത്രം. നടക്കുന്ന jobs പഴയ ക്രമത്തിൽ തുടരും.|Changes apply to new orders only. Running jobs keep the old order of stages.
Receive ചെയ്യുമ്പോൾ ചോദിക്കേണ്ടവ|Questions to ask when receiving
പേരും remarks-ഉം എപ്പോഴും ഉണ്ടാകും. കൂടുതൽ വേണ്ടത് ചേർക്കുക, ഉദാ: Machine number.|Name and remarks are always asked. Add more if needed, e.g. Machine number.
Passwords കാണിക്കുക|Show passwords
Passwords മറയ്ക്കുക|Hide passwords
നിങ്ങളുടെ Admin password|Your Admin password
തുറക്കുക|Open
Internet ഇല്ല. പഴയ വിവരങ്ങളാണ് കാണുന്നത്.|No internet. You are seeing older data.
ഇപ്പോഴുള്ള നിരക്കുകളും GST-യും സാമ്പിൾ മാത്രം. Prices-ൽ യഥാർത്ഥ നിരക്ക് നൽകി Save ചെയ്യുക.|The current rates and GST are samples only. Enter the real rates in Prices and Save.
Quotation ആർക്കാണ്?|Who is this quotation for?
മുകളിൽ ഒന്ന് തിരഞ്ഞെടുക്കുക. CRM-ൽ ഇതനുസരിച്ചാണ് വേർതിരിച്ച് വരുന്നത്.|Choose one above. CRM groups quotations by this.
3D ചിത്രം|3D picture
വിരൽ വശത്തേക്ക് നീക്കി ചിത്രം തിരിക്കാം.|Swipe sideways to turn the picture.
കള്ളി (വീതിയിൽ)|Panes (across width)
കള്ളി (ഉയരത്തിൽ)|Panes (across height)
ഒരെണ്ണം മാത്രം തിരഞ്ഞെടുക്കാം.|Choose only one.
Products: Dealer Pro വില, ₹ per sq.ft|Products: Dealer Pro price, ₹ per sq.ft
✓ ഒഴിവാക്കിയാൽ quotation-ൽ വരില്ല. × അമർത്തിയാൽ പൂർണ്ണമായി പോകും.|Unticked items are left out of quotations. × removes them completely.
പുതിയ feature എല്ലാ products-ലും വരും. വേണ്ടാത്ത product-ൽ നിന്ന് അതിന്റെ "{}" തുറന്ന് ഒഴിവാക്കാം.|A new feature is added to all products. To remove it from a product, open that product's "$1" and untick it.
വില ഒഴിച്ചിട്ടാൽ മുകളിലെ "{}" നിരക്ക് എടുക്കും.|If the price is left empty, the "$1" rate above is used.
Thickness (mm), comma ഇട്ട് എഴുതുക|Thickness (mm), separated by commas
പഴയ quotation-കളിലെ വില മാറില്ല.|Prices in old quotations don't change.
Customer markup %, ഏറ്റവും കുറവ്|Customer markup %, minimum
Customer markup %, സാധാരണ|Customer markup %, normal
കള്ളികളുടെ എണ്ണം|Number of panes
Salesperson-ന് markup മാറ്റാം|Salesperson can change markup
Salesperson-ന് discount request അയക്കാം|Salesperson can send discount requests
Quotation ഉണ്ടാക്കാം|Create quotations
CRM, Quotations കാണാം|See CRM and quotations
എല്ലാവരുടെയും data കാണാം|See everyone's data
പുതിയ dealer ചേർക്കാം|Add new dealers
Production കാണാം|See production
Production-ൽ തുക കാണാം|See amounts in production
വില approve ചെയ്യാം|Approve prices
Products, prices മാറ്റാം|Change products and prices
Team & dealers മാറ്റാം|Change team and dealers
തിരഞ്ഞെടുക്കുക|Select
ഈ salesperson-ന് dealer ഇല്ല|This salesperson has no dealer
ആദ്യം salesperson തിരഞ്ഞെടുക്കുക|Select a salesperson first
+ പുതിയ customer|+ New customer
{}-ന് പുതിയ dealer|New dealer for $1
+ പുതിയ profile|+ New profile
1 കള്ളി|1 pane
2 കള്ളി|2 panes
3 കള്ളി|3 panes
4 കള്ളി|4 panes
Custom (കള്ളി താഴെ തിരഞ്ഞെടുക്കുക)|Custom (choose panes below)
{} ആക്കി. വില ₹{}|Changed to $1. Price ₹$2
ഈ product Wooden Texture-ൽ മാത്രമേ ഉള്ളൂ.|This product comes only in Wooden Texture.
Wood Finish ചേർത്തു: ₹{}|Wood Finish added: ₹$1
Wood Finish ഒഴിവാക്കി.|Wood Finish removed.
ഈ product-ന് Wooden Texture ഇല്ല. Products & prices-ൽ ചേർക്കാം.|This product has no Wooden Texture. Add it in Products & prices.
{}-ൽ {} ഉണ്ട്. വില കൂട്ടാൻ താഴെ tick ചെയ്യുക.|$1 includes $2. Tick below to add the price.
അളവ് നൽകി Add item അമർത്തുക. ഒരു quotation-ൽ പല products ചേർക്കാം.|Enter the size and tap Add item. One quotation can have many products.
Discount കഴിഞ്ഞ് base price-നു മുകളിൽ {}%.|$1% above base price after discount.
സാധാരണ വിലയിലും താഴെയാണ്.|This is below the normal price.
Discount മാറ്റിയ quotation-ന് വീണ്ടും approve ചെയ്യണം. Save ചെയ്യുമ്പോൾ request ആയി Admin-ന് പോകും.|A changed discount needs approval again. It goes to Admin as a request when you save.
Admin approval വേണം; അതുവരെ PDF കിട്ടില്ല.|Admin approval is needed. No PDF until then.
Discount വേണമെങ്കിൽ save ചെയ്ത ശേഷം quotation-ൽ നിന്ന് request അയക്കാം.|For a discount, save first, then send a request from the quotation.
അധിക വില ഇല്ല|No extra price
Features, ചിത്രം|Features and picture
ചിത്രം ഏതുപോലെ|Picture style
ഈ product-ൽ വരേണ്ട features|Features for this product
(പുതിയത്)|(new)
എല്ലാം|All
ഒന്നുമില്ല|None
Grill ലിസ്റ്റിൽ (ഒന്നു മാത്രം തിരഞ്ഞെടുക്കാവുന്നത്)|In the Grill list (only one can be chosen)
ഒന്നും കണ്ടെത്തിയില്ല.|Nothing found.
Save ചെയ്യുന്ന quotation-കൾ ഇവിടെ കാണാം.|Saved quotations appear here.
അടുത്ത update-ൽ വരും|Added at the next update
receive ചെയ്തിട്ടില്ല|Not received
Date and time (ഒഴിച്ചിട്ടാൽ ഇപ്പോഴത്തെ സമയം)|Date and time (empty means now)
ഇതുവരെ update ഇല്ല.|No updates yet.
Admin-ന്റെ തീരുമാനം കാത്തിരിക്കുന്നു. PDF-ൽ ഇപ്പോൾ discount വരില്ല.|Waiting for Admin. The PDF doesn't show the discount yet.
Request പിൻവലിക്കുക|Withdraw request
Discount മാറ്റുക|Change discount
Discount നൽകുക|Give discount
പുതിയ discount request|New discount request
കാരണം|Reason
Admin-ന് അയക്കുക|Send to Admin
ഇപ്പോൾ {} → discount കഴിഞ്ഞ് {} (GST ഉൾപ്പെടെ). Base price-നു മുകളിൽ {}|Now $1 → after discount $2 (incl. GST). Above base price $3
ഇപ്പോൾ|Now
Discount എത്രയെന്ന് നൽകുക.|Enter the discount.
Discount തുക കൂടുതലാണ്.|The discount is too large.
Discount request Admin-ന് അയച്ചു.|Discount request sent to Admin.
Discount approve ചെയ്തു.|Discount approved.
Discount save ചെയ്തു.|Discount saved.
Request നിരസിച്ചു.|Request rejected.
Request പിൻവലിച്ചു.|Request withdrawn.
Approve ചെയ്യാനുള്ളത്: {}|Waiting for approval: $1
ഇതുവരെ വിവരങ്ങളില്ല.|No data yet.
പേര് ചേർക്കാത്തവ ({})|Without a name ($1)
{} ഉണ്ടാക്കിയ quotations|Quotations made by $1
Order കിട്ടി|Order won
Order കിട്ടിയില്ല|Order lost
ഈ തിരഞ്ഞെടുപ്പിൽ quotation ഇല്ല.|No quotation in this selection.
ഇതുവരെ ആരെയും ചേർത്തിട്ടില്ല.|No one added yet.
Internet ഇല്ല. വീണ്ടും ശ്രമിക്കുക.|No internet. Try again.
ഇത് മറ്റൊരാൾ ഇപ്പോൾ മാറ്റി. പുതിയ വിവരം നോക്കി വീണ്ടും ചെയ്യുക.|Someone else just changed this. Check the new details and try again.
ഇതിന് നിങ്ങൾക്ക് അനുവാദമില്ല.|You don't have permission for this.
വീണ്ടും login ചെയ്യുക.|Log in again.
Save ആയില്ല. വീണ്ടും ശ്രമിക്കുക.|Not saved. Try again.
Internet ഇല്ല.|No internet.
ഈ account നിർത്തിവെച്ചിരിക്കുന്നു. Admin-നെ ബന്ധപ്പെടുക.|This account is stopped. Contact your Admin.
Server കിട്ടിയില്ല.|Can't reach the server.
Username-ഉം password-ഉം നൽകുക.|Enter username and password.
കുറേ തവണ ശ്രമിച്ചു. അല്പം കഴിഞ്ഞ് നോക്കുക.|Too many tries. Wait a little.
Username അല്ലെങ്കിൽ password തെറ്റാണ്.|Wrong username or password.
Login ആയില്ല. വീണ്ടും ശ്രമിക്കുക.|Login failed. Try again.
Setup code-ഉം പേരും നൽകുക.|Enter the setup code and name.
Email ശരിയായി നൽകുക.|Enter a valid email.
Password 8 അക്ഷരമെങ്കിലും വേണം.|Password needs at least 8 characters.
രണ്ട് password-ഉം ഒരുപോലെയല്ല.|The two passwords don't match.
Admin login ആയി. Users & access-ൽ മറ്റുള്ളവരെ ചേർക്കാം.|Admin login created. Add others in Users & access.
Setup code തെറ്റാണ്.|Wrong setup code.
ഉണ്ടാക്കാനായില്ല. വീണ്ടും ശ്രമിക്കുക.|Couldn't create it. Try again.
{}: password മറന്നു|$1: forgot password
Username ശരിയായി നൽകുക.|Enter a valid username.
ഈ email-ൽ Admin account ഉണ്ടെങ്കിൽ code വരും. Spam-ഉം നോക്കുക.|If this email has an Admin account, a code will arrive. Check Spam too.
Request അയച്ചു. Admin പുതിയ password തരുന്നതുവരെ കാത്തിരിക്കുക.|Request sent. Wait for Admin to give you a new password.
അല്പം കഴിഞ്ഞ് വീണ്ടും ശ്രമിക്കുക.|Try again after a while.
അയക്കാനായില്ല. Internet നോക്കുക.|Couldn't send. Check the internet.
Password മാറ്റി. ഇനി login ചെയ്യുക.|Password changed. Now log in.
Code തെറ്റാണ് അല്ലെങ്കിൽ സമയം കഴിഞ്ഞു.|The code is wrong or expired.
നിർത്തി|Stopped
പഴയത് അറിയില്ല, പുതിയത് നൽകുക|Old one unknown, set a new one
എല്ലാ access-ഉം|Full access
{} മാറ്റുക|Edit $1
പുതിയ user|New user
ഇത് save ചെയ്താൽ ആപ്പ് തുറക്കാൻ login നിർബന്ധമാകും. Password എഴുതി സൂക്ഷിക്കുക.|After saving, a login is required to open the app. Write the password down.
+ പുതിയ പേര്|+ New name
(മാറ്റാൻ മാത്രം എഴുതുക)|(type only to change)
(8 അക്ഷരമെങ്കിലും)|(at least 8 characters)
Password (മാറ്റാൻ മാത്രം എഴുതുക)|Password (type only to change)
നിങ്ങളുടെ Admin password (password മാറ്റാനും പുതിയ user-നും)|Your Admin password (to change passwords and add users)
Name നൽകുക.|Enter a name.
Username: 3 അക്ഷരമെങ്കിലും വേണം. English അക്ഷരം, അക്കം, . _ - മാത്രം.|Username: at least 3 characters. English letters, numbers, . _ - only.
ഈ username നിലവിലുണ്ട്.|This username already exists.
Password നൽകുക.|Enter a password.
Section തിരഞ്ഞെടുക്കുക.|Select a section.
ഒരു Admin എങ്കിലും വേണം.|At least one Admin is needed.
നിങ്ങളുടെ Admin password ശരിയായി നൽകുക.|Enter your correct Admin password.
{} save ചെയ്തു.|$1 saved.
ഈ username അല്ലെങ്കിൽ email നിലവിലുണ്ട്.|This username or email already exists.
ലിസ്റ്റ് load ആകുന്നു. അല്പം കഴിഞ്ഞ് ശ്രമിക്കുക.|The list is loading. Try again shortly.
Save ആയില്ല. Admin permission വേണം.|Not saved. Admin permission is needed.
{}: {}-ന്റെ കയ്യിൽ (Hold)|$1: with $2 (Hold)
{}: {}-ന്റെ കയ്യിൽ|$1: with $2
{}: ആരും receive ചെയ്തിട്ടില്ല (Hold)|$1: not received (Hold)
{}: മറ്റൊരാൾക്ക് കൈമാറുക|$1: hand over to someone
{}: ആരും receive ചെയ്തിട്ടില്ല|$1: not received
മറ്റൊരാൾ (പുതിയ പേര്)|Someone else (new name)
Receive ചെയ്താലേ Completed, Hold എന്നിവ വരൂ.|Completed and Hold appear after it is received.
{}-ന് മാത്രമേ ഇത് മാറ്റാനാവൂ.|Only $1 can change this.
Remarks (Hold ആണെങ്കിൽ കാരണം നിർബന്ധം)|Remarks (reason needed for Hold)
ഈ തിരഞ്ഞെടുപ്പിൽ job ഇല്ല.|No job in this selection.
CRM-ൽ "Order കിട്ടി" കൊടുത്താൽ job ഇവിടെ വരും.|Mark "Order won" in CRM and the job appears here.
Closed ആയി കണക്കാക്കുക|Count as Closed
നിർബന്ധം|Required
{}: പേര് ഒഴിച്ചിടരുത്.|$1: don't leave the name empty.
{}: ഒരേ പേര് രണ്ടു തവണ, {}|$1: same name twice, $2
Category പേര് നൽകുക.|Enter the category name.
ഒരു category എങ്കിലും വേണം.|At least one category is needed.
ഒരു section എങ്കിലും വേണം.|At least one section is needed.
Options load ആകുന്നു. അല്പം കഴിഞ്ഞ് ശ്രമിക്കുക.|Options are loading. Try again shortly.
3D ചിത്രം തയ്യാറാക്കുന്നു: {}|Preparing 3D picture: $1
PDF തയ്യാറാക്കുന്നു…|Preparing PDF…
PDF ആപ്പിൽ മാത്രമേ save ചെയ്യാനാവൂ.|PDF can be saved only in the app.
PDF save ആയില്ല. വീണ്ടും ശ്രമിക്കുക.|PDF not saved. Try again.
ഇത് order ആയി, ഇനി മാറ്റാനാവില്ല. മാറ്റണമെങ്കിൽ job-ൽ Back to quotation അമർത്തുക.|This is now an order and can't be changed. To change it, tap Back to quotation in the job.
Dealer, Customer, In-house ഇതിൽ ഒന്ന് തിരഞ്ഞെടുക്കുക.|Choose Dealer, Customer or In-house.
Salesperson തിരഞ്ഞെടുക്കുക.|Select a salesperson.
Dealer തിരഞ്ഞെടുക്കുക.|Select a dealer.
In-house profile തിരഞ്ഞെടുക്കുക.|Select an in-house profile.
Customer name നൽകുക.|Enter the customer name.
Admin approval വേണം.|Admin approval is needed.
{}: cloud കിട്ടിയില്ല, page അടച്ചാൽ ഇത് നഷ്ടപ്പെടും.|$1: not connected. This is lost if you close the page.
Save ആയില്ല. Edit permission-ഉം internet-ഉം നോക്കുക.|Not saved. Check edit permission and internet.
{}% മുതൽ {}% വരെ മാത്രം.|Only from $1% to $2%.
Width, height, quantity ശരിയായി നൽകുക.|Enter a valid width, height and quantity.
Glass type-ഉം thickness-ഉം തിരഞ്ഞെടുക്കുക.|Select glass type and thickness.
ഈ product ഇപ്പോൾ active അല്ല.|This product is not active now.
Advance തുക നൽകി Save update അമർത്തുക.|Enter the advance amount and tap Save update.
Order ഉറപ്പിക്കാൻ Save update അമർത്തുക.|Tap Save update to confirm the order.
Save ആയില്ല. Internet-ഉം permission-ഉം നോക്കുക.|Not saved. Check internet and permission.
{} ഒഴിവാക്കി. പഴയ quotation-കൾ മായില്ല.|$1 removed. Old quotations are kept.
Delete ആയില്ല. Internet നോക്കുക.|Not deleted. Check the internet.
വിവരങ്ങൾ save ചെയ്തു.|Details saved.
മാറ്റാനായില്ല.|Couldn't change it.
Admin password തെറ്റാണ്.|Wrong Admin password.
തുറക്കാനായില്ല. വീണ്ടും ശ്രമിക്കുക.|Couldn't open. Try again.
{}-ന്റെ login മായ്ച്ചു. പഴയ quotation-കൾ മായില്ല.|Login of $1 deleted. Old quotations are kept.
Delete ആയില്ല.|Not deleted.
Save ആയില്ല.|Not saved.
{} ഇപ്പോൾ {}-ന്റെ കീഴിലുണ്ട്. Team & dealers-ൽ മാറ്റാം.|$1 is now under $2. Change it in Team & dealers.
{} നിലവിലുണ്ട്.|$1 already exists.
{} ചേർത്തു.|$1 added.
Admin approval കഴിഞ്ഞേ order ആക്കാനാവൂ.|It can become an order only after Admin approval.
Discount request തീരുമാനമായിട്ടില്ല. Admin approve ചെയ്ത ശേഷം, അല്ലെങ്കിൽ request പിൻവലിച്ച് order ആക്കുക.|The discount request is not decided. Make the order after Admin approves, or withdraw the request.
Sales order {} ഉണ്ടാക്കി.|Sales order $1 created.
Advance amount നൽകുക.|Enter the advance amount.
ഇത് revise ചെയ്തതാണ്. പുതിയ quotation order ആക്കുക.|This one was revised. Make the order from the new quotation.
Approve ആയില്ല.|Not approved.
Restore ആയില്ല.|Not restored.
Delete ചെയ്തു. Filters-ൽ Status: Deleted നോക്കിയാൽ തിരികെ എടുക്കാം.|Deleted. Find it under Filters, Status: Deleted to restore.
{}-ന്റെ quotation അല്ലെങ്കിൽ dealer ഉള്ളതിനാൽ മായ്ക്കാതെ ✓ ഒഴിവാക്കി. പുതിയ quotation-ൽ ഇനി വരില്ല.|$1 has quotations or dealers, so it was unticked, not deleted. It won't appear in new quotations.
{} ഒഴിവാക്കി.|$1 removed.
ഈ പേര് നിലവിലുണ്ട്.|This name already exists.
Receive ചെയ്യുന്നയാളുടെ പേര് നൽകുക.|Enter the name of the person receiving.
Hold ആക്കുന്നതിന്റെ കാരണം Remarks-ൽ എഴുതുക.|Write the reason for Hold in Remarks.
{} നൽകുക.|Enter $1.
{} ഒഴിവാക്കി. ഉറപ്പിക്കാൻ Save prices അമർത്തുക.|$1 removed. Tap Save prices to confirm.
മാറ്റങ്ങൾ ഒഴിവാക്കി.|Changes discarded.
{} ഉപയോഗത്തിലുള്ളതിനാൽ മായ്ക്കാനാവില്ല. പകരം ✓ ഒഴിവാക്കി, ഇനി ലിസ്റ്റിൽ വരില്ല.|$1 is in use, so it can't be deleted. It was unticked and won't appear in lists.
ഒരേ പേര് രണ്ടു തവണ: {}|Same name twice: $1
Customer markup: സാധാരണ % കുറഞ്ഞ %-നേക്കാൾ താഴെയാകരുത്.|Customer markup: normal % can't be below minimum %.
ഒരു product എങ്കിലും വേണം.|At least one product is needed.
Active products-ന് എല്ലാം വില നൽകുക.|Give a price to every active product.
വിലകൾ load ആകുന്നു. അല്പം കഴിഞ്ഞ് ശ്രമിക്കുക.|Prices are loading. Try again shortly.
Cloud കിട്ടിയില്ല, page അടച്ചാൽ ഈ വിലകൾ നഷ്ടപ്പെടും.|Not connected. These prices are lost if you close the page.
ഈ ഫോണിൽ 3D ചിത്രം കിട്ടില്ല. Catalog drawing കാണിക്കുന്നു.|This phone can't show the 3D picture. Showing the catalogue drawing.
`.trim().split('\n').map(l=>l.split('|'));
// Other languages cover the main labels and common messages; anything else stays in English.
const LANGS={en:'English',ml:'മലയാളം',hi:'हिन्दी',te:'తెలుగు',ta:'தமிழ்',kn:'ಕನ್ನಡ'},COL=['hi','te','ta','kn'].indexOf(lang)+1;
const other=new Map(COL?`
Login|लॉगिन|లాగిన్|உள்நுழைக|ಲಾಗಿನ್
Logout|लॉगआउट|లాగౌట్|வெளியேறு|ಲಾಗೌಟ್
Password|पासवर्ड|పాస్‌వర్డ్|கடவுச்சொல்|ಪಾಸ್‌ವರ್ಡ್
Password again|पासवर्ड दोबारा|పాస్‌వర్డ్ మళ్లీ|கடவுச்சொல் மீண்டும்|ಪಾಸ್‌ವರ್ಡ್ ಮತ್ತೊಮ್ಮೆ
Password (at least 8 characters)|पासवर्ड (कम से कम 8 अक्षर)|పాస్‌వర్డ్ (కనీసం 8 అక్షరాలు)|கடவுச்சொல் (குறைந்தது 8 எழுத்துகள்)|ಪಾಸ್‌ವರ್ಡ್ (ಕನಿಷ್ಠ 8 ಅಕ್ಷರಗಳು)
Forgot password?|पासवर्ड भूल गए?|పాస్‌వర్డ్ మర్చిపోయారా?|கடவுச்சொல் மறந்துவிட்டதா?|ಪಾಸ್‌ವರ್ಡ್ ಮರೆತಿರಾ?
Username (Admin: email)|यूज़रनेम (एडमिन: ईमेल)|యూజర్‌నేమ్ (అడ్మిన్: ఈమెయిల్)|பயனர் பெயர் (அட்மின்: மின்னஞ்சல்)|ಬಳಕೆದಾರ ಹೆಸರು (ಅಡ್ಮಿನ್: ಇಮೇಲ್)
Create Admin login|एडमिन लॉगिन बनाएँ|అడ్మిన్ లాగిన్ సృష్టించండి|அட்மின் உள்நுழைவை உருவாக்கு|ಅಡ್ಮಿನ್ ಲಾಗಿನ್ ರಚಿಸಿ
Setup code|सेटअप कोड|సెటప్ కోడ్|அமைவுக் குறியீடு|ಸೆಟಪ್ ಕೋಡ್
Name|नाम|పేరు|பெயர்|ಹೆಸರು
Email|ईमेल|ఈమెయిల్|மின்னஞ்சல்|ಇಮೇಲ್
Mobile|मोबाइल|మొబైల్|கைபேசி|ಮೊಬೈಲ್
Location|स्थान|ప్రదేశం|இடம்|ಸ್ಥಳ
Home|होम|హోమ్|முகப்பு|ಮುಖಪುಟ
Back|वापस|వెనుకకు|பின்செல்|ಹಿಂದೆ
Save|सेव करें|సేవ్ చేయండి|சேமி|ಉಳಿಸಿ
Cancel|रद्द करें|రద్దు చేయండి|ரத்துசெய்|ರದ್ದುಮಾಡಿ
Edit|बदलें|మార్చండి|திருத்து|ತಿದ್ದಿ
Delete|हटाएँ|తొలగించండి|நீக்கு|ಅಳಿಸಿ
Add|जोड़ें|జోడించండి|சேர்|ಸೇರಿಸಿ
All|सभी|అన్నీ|அனைத்தும்|ಎಲ್ಲಾ
Select|चुनें|ఎంచుకోండి|தேர்ந்தெடு|ಆಯ್ಕೆಮಾಡಿ
Today|आज|ఈరోజు|இன்று|ಇಂದು
New|नया|కొత్త|புதியது|ಹೊಸದು
New quotation|नया कोटेशन|కొత్త కొటేషన్|புதிய விலைப்புள்ளி|ಹೊಸ ಕೊಟೇಶನ್
Quotations|कोटेशन|కొటేషన్లు|விலைப்புள்ளிகள்|ಕೊಟೇಶನ್‌ಗಳು
Save quotation|कोटेशन सेव करें|కొటేషన్ సేవ్ చేయండి|விலைப்புள்ளியைச் சேமி|ಕೊಟೇಶನ್ ಉಳಿಸಿ
Production|उत्पादन|ఉత్పత్తి|உற்பத்தி|ಉತ್ಪಾದನೆ
Customer|ग्राहक|కస్టమర్|வாடிக்கையாளர்|ಗ್ರಾಹಕ
Customer name|ग्राहक का नाम|కస్టమర్ పేరు|வாடிக்கையாளர் பெயர்|ಗ್ರಾಹಕರ ಹೆಸರು
Dealer|डीलर|డీలర్|விற்பனை முகவர்|ಡೀಲರ್
Dealers|डीलर|డీలర్లు|முகவர்கள்|ಡೀಲರ್‌ಗಳು
Salesperson|सेल्सपर्सन|సేల్స్‌పర్సన్|விற்பனையாளர்|ಮಾರಾಟಗಾರ
Users & access|यूज़र और अनुमति|యూజర్లు & అనుమతులు|பயனர்கள் & அனுமதி|ಬಳಕೆದಾರರು & ಅನುಮತಿ
Options|विकल्प|ఎంపికలు|விருப்பங்கள்|ಆಯ್ಕೆಗಳು
Product|उत्पाद|ఉత్పత్తి రకం|பொருள்|ಉತ್ಪನ್ನ
Category|श्रेणी|వర్గం|வகை|ವರ್ಗ
Width|चौड़ाई|వెడల్పు|அகலம்|ಅಗಲ
Height|ऊँचाई|ఎత్తు|உயரம்|ಎತ್ತರ
Unit|इकाई|యూనిట్|அலகு|ಘಟಕ
Quantity|मात्रा|పరిమాణం|எண்ணிக்கை|ಪ್ರಮಾಣ
Colour|रंग|రంగు|நிறம்|ಬಣ್ಣ
Design|डिज़ाइन|డిజైన్|வடிவமைப்பு|ವಿನ್ಯಾಸ
Features|विशेषताएँ|ఫీచర్లు|அம்சங்கள்|ವೈಶಿಷ್ಟ್ಯಗಳು
Add item|आइटम जोड़ें|ఐటమ్ జోడించండి|பொருளைச் சேர்|ಐಟಂ ಸೇರಿಸಿ
Discount|छूट|తగ్గింపు|தள்ளுபடி|ರಿಯಾಯಿತಿ
Subtotal|उप-योग|ఉప మొత్తం|கூட்டுத்தொகை|ಉಪಮೊತ್ತ
Total|कुल|మొత్తం|மொத்தம்|ಒಟ್ಟು
Download PDF|PDF डाउनलोड करें|PDF డౌన్‌లోడ్ చేయండి|PDF பதிவிறக்கு|PDF ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ
Remarks|टिप्पणी|వ్యాఖ్యలు|குறிப்புகள்|ಟಿಪ್ಪಣಿ
Status|स्थिति|స్థితి|நிலை|ಸ್ಥಿತಿ
Follow-up|फ़ॉलो-अप|ఫాలో-అప్|பின்தொடர்தல்|ಫಾಲೋ-ಅಪ್
Follow-ups|फ़ॉलो-अप|ఫాలో-అప్‌లు|பின்தொடர்தல்கள்|ಫಾಲೋ-ಅಪ್‌ಗಳು
Next follow-up|अगला फ़ॉलो-अप|తదుపరి ఫాలో-అప్|அடுத்த பின்தொடர்தல்|ಮುಂದಿನ ಫಾಲೋ-ಅಪ್
Overdue|समय निकल गया|గడువు దాటింది|காலம் கடந்தவை|ಅವಧಿ ಮೀರಿದೆ
Make order|ऑर्डर बनाएँ|ఆర్డర్ చేయండి|ஆர்டர் செய்|ಆರ್ಡರ್ ಮಾಡಿ
Completed|पूरा हुआ|పూర్తయింది|முடிந்தது|ಪೂರ್ಣಗೊಂಡಿದೆ
Hold|रोकें|నిలిపివేయండి|நிறுத்திவை|ತಡೆಹಿಡಿಯಿರಿ
Resume|फिर शुरू करें|తిరిగి ప్రారంభించండి|மீண்டும் தொடர்|ಮುಂದುವರಿಸಿ
Approve|मंज़ूर करें|ఆమోదించండి|அங்கீகரி|ಅನುಮೋದಿಸಿ
Not received|प्राप्त नहीं हुआ|అందలేదు|பெறப்படவில்லை|ಸ್ವೀಕರಿಸಿಲ್ಲ
Try again|फिर कोशिश करें|మళ్లీ ప్రయత్నించండి|மீண்டும் முயற்சி செய்|ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ
No internet.|इंटरनेट नहीं है।|ఇంటర్నెట్ లేదు.|இணைய இணைப்பு இல்லை.|ಇಂಟರ್ನೆಟ್ ಇಲ್ಲ.
Enter username and password.|यूज़रनेम और पासवर्ड डालें।|యూజర్‌నేమ్, పాస్‌వర్డ్ ఇవ్వండి.|பயனர் பெயர், கடவுச்சொல் உள்ளிடவும்.|ಬಳಕೆದಾರ ಹೆಸರು, ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ.
Wrong username or password.|गलत यूज़रनेम या पासवर्ड।|యూజర్‌నేమ్ లేదా పాస్‌వర్డ్ తప్పు.|பயனர் பெயர் அல்லது கடவுச்சொல் தவறு.|ಬಳಕೆದಾರ ಹೆಸರು ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ತಪ್ಪಾಗಿದೆ.
Not saved. Try again.|सेव नहीं हुआ। फिर कोशिश करें।|సేవ్ కాలేదు. మళ్లీ ప్రయత్నించండి.|சேமிக்கப்படவில்லை. மீண்டும் முயற்சிக்கவும்.|ಉಳಿಸಲಾಗಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.
`.trim().split('\n').map(l=>{const c=l.split('|');return[c[0],c[COL]]}):[]);
const tr=s=>{if(!COL)return en(s);const e=en(s),v=other.get(norm(e));return v===undefined?e:e.match(/^\s*/)[0]+v+e.match(/\s*$/)[0]};
const ml=/[\u0d00-\u0d7f]/,norm=s=>s.replace(/\s+/g,' ').trim(),re=s=>s.replace(/[.*+?^$()|[\]\\{}]/g,'\\$&');
const exact=new Map(D.filter(([k])=>!k.includes('{}')).map(([k,v])=>[norm(k),v]));
const pats=D.filter(([k])=>k.includes('{}')).map(([k,v])=>[new RegExp('^'+norm(k).split('{}').map(re).join('(.*?)')+'$'),v]);
const parts=[...exact].filter(([k])=>ml.test(k)&&k.length>12).sort((a,b)=>b[0].length-a[0].length);
function en(s){if(!ml.test(s))return s;const t=norm(s),lead=s.match(/^\s*/)[0],tail=s.match(/\s*$/)[0];let r=exact.get(t);
 if(r===undefined)for(const[p,v]of pats){const m=t.match(p);if(m){r=v.replace(/\$(\d)/g,(_,i)=>en(m[i]));break}}
 if(r===undefined){r=t;for(const[k,v]of parts)if(r.includes(k))r=r.split(k).join(v)}
 return r===t?s:lead+r+tail}
window.archEnglish=en;
const ATTR=['placeholder','title','aria-label'];
function walk(n){if(n.nodeType===3){const p=n.parentNode;if(p&&!/^(SCRIPT|STYLE|TEXTAREA)$/.test(p.nodeName)){const v=tr(n.data);if(v!==n.data)n.data=v}return}
 if(n.nodeType!==1||/^(SCRIPT|STYLE)$/.test(n.nodeName))return;for(const a of ATTR){const v=n.getAttribute(a);if(v){const w=tr(v);if(w!==v)n.setAttribute(a,w)}}for(const c of n.childNodes)walk(c)}
addEventListener('DOMContentLoaded',()=>{
 for(const id of['v-login','v-home']){const box=document.getElementById(id);if(!box)continue;const b=document.createElement('select');b.setAttribute('aria-label','Language');b.style.cssText='display:block;width:auto;margin:20px auto 0';
  for(const[k,n]of Object.entries(LANGS))b.add(new Option(n,k,false,k===lang));
  b.onclick=e=>e.stopPropagation();b.onchange=()=>{try{localStorage.setItem(KEY,b.value)}catch(x){}location.reload()};box.append(b)}
 if(lang==='ml')return;document.documentElement.lang=lang;walk(document.body);
 new MutationObserver(list=>{for(const m of list){if(m.type==='childList')m.addedNodes.forEach(walk);else walk(m.target)}}).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:ATTR})});
})();
