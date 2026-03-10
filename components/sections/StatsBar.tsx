import { Users, Star, Calendar, MapPin } from 'lucide-react';
import { stats } from '@/lib/data';

const icons = { users: Users, star: Star, calendar: Calendar, 'map-pin': MapPin } as const;

export default function StatsBar() {
    return (
        <div className="relative z-10 mx-auto -mt-8 max-w-5xl px-6 lg:px-10">
            <div className="overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-slate-100">
                <dl className="grid grid-cols-2 divide-x divide-y divide-slate-100 sm:grid-cols-4 sm:divide-y-0">
                    {stats.map((stat) => {
                        const Icon = icons[stat.icon as keyof typeof icons];
                        return (
                            <div key={stat.label} className="flex flex-col items-center gap-3 px-8 py-10 text-center">
                                {Icon && (
                                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50">
                                        <Icon className="h-6 w-6 text-brand-700" aria-hidden="true" />
                                    </div>
                                )}
                                <dt className="text-sm font-medium text-slate-500">{stat.label}</dt>
                                <dd className="text-3xl font-extrabold tracking-tight text-brand-800">{stat.value}</dd>
                            </div>
                        );
                    })}
                </dl>
            </div>
        </div>
    );
}
