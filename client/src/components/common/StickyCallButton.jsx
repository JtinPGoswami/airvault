
import { Phone } from 'lucide-react'

const StickyCallButton = ({
    phoneNumber = '+61200000000',
    label = 'Call Us',
}) => {
    return (
        <a
            href={`tel:${phoneNumber}`}
            aria-label={`Call ${phoneNumber}`}
            className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-3 font-semibold text-white shadow-lg transition-all duration-200 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-xl"
        >
            <Phone size={20} />
            <span>{label}</span>
        </a>
    )
}

export default StickyCallButton
