import appointment_img from './appointment_img.png'
import header_img from './banner_logo.png'
import group_profiles from './group_profiles.png'
import profile_pic from './profile_pic.png'
import contact_image from './contact_farm.jpg'
import about_image from './about_farm.jpg'
import logo from './logo.svg'
import dropdown_icon from './dropdown_icon.svg'
import menu_icon from './menu_icon.svg'
import cross_icon from './cross_icon.png'
import chats_icon from './chats_icon.svg'
import verified_icon from './verified_icon.svg'
import arrow_icon from './arrow_icon.svg'
import info_icon from './info_icon.svg'
import upload_icon from './upload_icon.png'
import stripe_logo from './stripe_logo.png'
import razorpay_logo from './razorpay_logo.png'
import kesar_mango_box from './kesar_mango_box.png'
import kesar_mango_basket from './kesar_mango_basket.png'

export const assets = {
    appointment_img,
    header_img,
    group_profiles,
    logo,
    chats_icon,
    verified_icon,
    info_icon,
    profile_pic,
    arrow_icon,
    contact_image,
    about_image,
    menu_icon,
    cross_icon,
    dropdown_icon,
    upload_icon,
    stripe_logo,
    razorpay_logo
}

export const doctors = [
    {
        _id: 'doc1',
        name: 'Super Premium Gir Kesar Box',
        image: kesar_mango_box,
        speciality: 'Premium Kesar',
        degree: 'Grade A++ (Jumbo)',
        experience: '10 kg Box',
        about: 'Our finest export-quality Gir Kesar mangoes from Talala Gir. Selected for extreme sweetness, rich aroma, and perfect shape.',
        fees: 1400,
        address: {
            line1: 'Talala Gir Foothills',
            line2: 'Gujarat, India'
        }
    },
    {
        _id: 'doc2',
        name: 'Organic Certified Gir Kesar Box',
        image: kesar_mango_basket,
        speciality: 'Organic Kesar',
        degree: 'Certified Organic',
        experience: '5 kg Box',
        about: 'Cultivated using purely natural farming methods. Absolutely carbide-free, ripening naturally to deliver clean, sweet flavor.',
        fees: 750,
        address: {
            line1: 'Talala Gir Foothills',
            line2: 'Gujarat, India'
        }
    },
    {
        _id: 'doc3',
        name: 'Family Gir Kesar Harvest Box',
        image: kesar_mango_box,
        speciality: 'Family Kesar',
        degree: 'Grade A',
        experience: '10 kg Box',
        about: 'Perfect size for large families. Authentic Kesar mangoes handpicked from our mature orchard trees, ready to slice.',
        fees: 1100,
        address: {
            line1: 'Talala Gir Foothills',
            line2: 'Gujarat, India'
        }
    },
    {
        _id: 'doc4',
        name: 'Bulk Gir Kesar Pack',
        image: kesar_mango_basket,
        speciality: 'Bulk Kesar',
        degree: 'Orchard Direct',
        experience: '20 kg Box',
        about: 'Wholesale-volume packaging of our sweet Kesar mangoes. Excellent for events, corporate gifting, or pickle pulp batches.',
        fees: 2000,
        address: {
            line1: 'Talala Gir Foothills',
            line2: 'Gujarat, India'
        }
    },
    {
        _id: 'doc5',
        name: 'Mini Gift Gir Kesar Box',
        image: kesar_mango_box,
        speciality: 'Mini Kesar',
        degree: 'Grade A+ (Premium)',
        experience: '3 kg Box',
        about: 'Compact, beautifully packed box of fresh Gir Kesar. Designed for gifting or small households to savor real Talala sweetness.',
        fees: 450,
        address: {
            line1: 'Talala Gir Foothills',
            line2: 'Gujarat, India'
        }
    },
    {
        _id: 'doc6',
        name: 'Organic Orchard Select Kesar',
        image: kesar_mango_basket,
        speciality: 'Organic Kesar',
        degree: '100% Organic',
        experience: '10 kg Box',
        about: 'Grown with vermicompost and biological pest control. Carbide-free naturally ripened for rich golden saffron pulp.',
        fees: 1350,
        address: {
            line1: 'Talala Gir Foothills',
            line2: 'Gujarat, India'
        }
    },
    {
        _id: 'doc7',
        name: 'Talala Premium Export Kesar Box',
        image: kesar_mango_box,
        speciality: 'Premium Kesar',
        degree: 'Jumbo Size',
        experience: '5 kg Box',
        about: 'Jumbo-sized Gir Kesar mangoes hand-selected for export. Intense aroma and deep saffron-colored sweet pulp.',
        fees: 800,
        address: {
            line1: 'Talala Gir Foothills',
            line2: 'Gujarat, India'
        }
    },
    {
        _id: 'doc8',
        name: 'Orchard Fresh Family Kesar',
        image: kesar_mango_basket,
        speciality: 'Family Kesar',
        degree: 'Grade A Quality',
        experience: '5 kg Box',
        about: 'Great-value family box containing fresh, sweet Talala Kesar mangoes plucked at optimal maturity.',
        fees: 600,
        address: {
            line1: 'Talala Gir Foothills',
            line2: 'Gujarat, India'
        }
    },
]